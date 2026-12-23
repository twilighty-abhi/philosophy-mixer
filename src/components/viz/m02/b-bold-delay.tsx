"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const T = 40;
const DT = 0.1;
const W = 640;
const H = 240;
const PAD = { l: 44, r: 12, t: 16, b: 34 };

// A standard textbook model of the blood response to a brief burst of activity
// (difference of two gamma functions). It peaks about 5 seconds after the burst.
const F15 = 1307674368000;
function hrf(t: number) {
  if (t <= 0) return 0;
  return (t ** 5 * Math.exp(-t)) / 120 - (t ** 15 * Math.exp(-t)) / (6 * F15);
}
const PEAK = (() => {
  let best = 0;
  for (let t = 0; t < 20; t += 0.01) best = Math.max(best, hrf(t));
  return best;
})();

export function BoldDelay() {
  const [count, setCount] = useState(2);
  const [gap, setGap] = useState(12);
  const events = useMemo(() => Array.from({ length: count }, (_, i) => 2 + i * gap).filter((e) => e < T - 1), [count, gap]);

  const bold = useMemo(() => {
    const pts: [number, number][] = [];
    for (let t = 0; t <= T + 1e-9; t += DT) pts.push([t, events.reduce((s, e) => s + hrf(t - e) / PEAK, 0)]);
    return pts;
  }, [events]);

  const maxV = Math.max(1.2, ...bold.map((p) => p[1]));
  const x = (t: number) => PAD.l + (t / T) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v + 0.25) / (maxV + 0.25)) * (H - PAD.t - PAD.b);
  const firstPeak = events.length ? events[0] + 5 : 0;
  const separable = count === 1 || gap >= 8;

  return (
    <Frame
      title="Fast neurons, slow blood"
      caption="A model, not real data: a standard textbook shape for the blood response to a brief burst of neural activity, which peaks about 5 seconds later (studies give about 4 to 6 seconds). The bursts themselves last well under a second."
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Bursts of activity:</span>
        {[1, 2, 4].map((k) => (
          <Pill key={k} active={count === k} onClick={() => setCount(k)}>
            {k}
          </Pill>
        ))}
      </div>
      {count > 1 && (
        <div className="mt-2">
          <Slider label="Seconds between bursts" value={gap} min={1} max={16} step={0.5} onChange={setGap} format={(v) => `${v} s`} />
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${events.length} brief neural bursts${count > 1 ? `, ${gap} seconds apart` : ""}, and the slower blood response, which peaks about 5 seconds after each burst.`}
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} stroke={C.grid} />
        {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((t) => (
          <text key={t} x={x(t)} y={H - 14} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t} s
          </text>
        ))}
        {events.map((e, i) => (
          <rect key={i} x={x(e) - 2} y={y(1.05)} width="4" height={y(0) - y(1.05)} fill={C.b} />
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={bold.map(([t, v]) => `${x(t)},${y(v)}`).join(" ")} />
        {events.length > 0 && (
          <>
            <line x1={x(events[0])} x2={x(firstPeak)} y1={y(1.15)} y2={y(1.15)} stroke="currentColor" strokeOpacity="0.6" />
            <text x={(x(events[0]) + x(firstPeak)) / 2} y={y(1.15) - 5} textAnchor="middle" fontSize="10" fill={C.soft}>
              about 5 s
            </text>
          </>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5" style={{ background: C.b }} /> Neural burst
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: C.a }} /> Blood (BOLD) response
        </span>
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        {separable
          ? "Each burst produces its own slow wave of blood, delayed by several seconds."
          : "The bursts are so close together that their blood responses merge into one blob. The scanner cannot tell them apart in time, though EEG easily could."}
      </p>
    </Frame>
  );
}
