"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

const MAXW = 16; // weeks shown
const W = 640;
const H = 220;
const PAD = { l: 44, r: 14, t: 26, b: 36 };

// Sensitivity by age in weeks. The three anchor points come from Hubel and Wiesel (1970):
// begins near the start of week 4, high until about 6 to 8 weeks, gone by about 3 months.
// The straight-line ramps between those points are a simplification.
function sensitivity(w: number) {
  if (w < 3) return 0;
  if (w < 4) return w - 3;
  if (w < 7) return 1;
  if (w < 13) return 1 - (w - 7) / 6;
  return 0;
}

// Illustrative model: the shift grows with the sensitivity summed over the closure.
function shiftFor(start: number, days: number) {
  let s = 0;
  const step = 1 / 7;
  for (let d = 0; d < days; d++) s += sensitivity(start + d * step) * step;
  return Math.min(1, s / 1); // a full week at peak sensitivity gives the full shift
}

const NORMAL = [30, 40, 30];
const SHIFTED = [3, 12, 85];
const BINS = ["Mainly the closed eye", "Both eyes", "Mainly the open eye"];

export function CriticalPeriod() {
  const [start, setStart] = useState(6);
  const [days, setDays] = useState(7);
  const [adult, setAdult] = useState(false);
  const shift = useMemo(() => (adult ? 0 : shiftFor(start, days)), [adult, start, days]);
  const bars = NORMAL.map((n, i) => Math.round(n + (SHIFTED[i] - n) * shift));

  const x = (w: number) => PAD.l + (w / MAXW) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const curve = Array.from({ length: MAXW * 10 + 1 }, (_, i) => i / 10).map((w) => `${x(w)},${y(sensitivity(w))}`).join(" ");
  const end = Math.min(MAXW, start + days / 7);

  return (
    <Frame
      title="The critical period: when closing one eye matters"
      caption="The three timing points (start near week 4, high until about weeks 6 to 8, gone by about 3 months) and the adult result are from Hubel and Wiesel (1970). The smooth shape between those points and the bar heights are an illustrative model, not the study's data."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!adult} onClick={() => setAdult(false)}>
          Kitten
        </Pill>
        <Pill active={adult} onClick={() => setAdult(true)}>
          Adult cat, one eye closed for over a year
        </Pill>
      </div>

      {!adult && (
        <div className="mt-3 space-y-2">
          <Slider label="Age when the eye is closed" value={start} min={0} max={15} step={0.5} onChange={setStart} format={(v) => `${v} wk`} />
          <Slider label="Days kept closed" value={days} min={1} max={28} step={1} onChange={setDays} format={(v) => `${v} d`} />
        </div>
      )}

      <div className="mt-3 grid gap-4 md:grid-cols-[1.6fr_1fr]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={adult ? "Sensitivity curve over the first 16 weeks. Adult cat selected: outside the window, no shift." : `Sensitivity curve over the first 16 weeks, with one eye closed from week ${start} for ${days} days.`}
        >
          {[0, 0.5, 1].map((g) => (
            <g key={g}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
              <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                {g === 0 ? "none" : g === 1 ? "high" : ""}
              </text>
            </g>
          ))}
          {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((w) => (
            <text key={w} x={x(w)} y={H - 18} textAnchor="middle" fontSize="11" fill={C.soft}>
              {w}
            </text>
          ))}
          <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
            age in weeks
          </text>
          {!adult && <rect x={x(start)} y={PAD.t} width={Math.max(2, x(end) - x(start))} height={H - PAD.t - PAD.b} fill={C.b} fillOpacity="0.22" />}
          <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={curve} />
          <text x={x(3.2)} y={PAD.t - 8} fontSize="10" fill={C.soft}>starts ~week 4</text>
          <text x={x(7)} y={PAD.t - 8} fontSize="10" fill={C.soft} textAnchor="middle">high to ~6-8 wk</text>
          <text x={x(13)} y={PAD.t - 8} fontSize="10" fill={C.soft} textAnchor="middle">gone ~3 months</text>
          <line x1={x(13)} x2={x(13)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeDasharray="3 3" />
        </svg>

        <svg viewBox="0 0 260 220" className="w-full" role="img" aria-label={`Share of visual cortex cells driven by each eye: ${BINS.map((b, i) => `${b} ${bars[i]}%`).join(", ")}.`}>
          <text x="6" y="14" fontSize="11" fill={C.soft}>Cortex cells that respond to:</text>
          {bars.map((v, i) => {
            const bx = 20 + i * 80;
            const bh = (v / 100) * 140;
            return (
              <g key={i}>
                <rect x={bx} y={170 - bh} width="56" height={bh} fill={i === 2 ? C.b : i === 0 ? C.a : C.soft} fillOpacity="0.8" />
                <text x={bx + 28} y={164 - bh} textAnchor="middle" fontSize="11" fill="currentColor">
                  {v}%
                </text>
                {BINS[i].split(" ").reduce<string[][]>((rows, word) => {
                  const last = rows[rows.length - 1];
                  if (last && last.join(" ").length + word.length < 11) last.push(word);
                  else rows.push([word]);
                  return rows;
                }, []).map((row, j) => (
                  <text key={j} x={bx + 28} y={186 + j * 12} textAnchor="middle" fontSize="10" fill={C.soft}>
                    {row.join(" ")}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-2 text-sm" aria-live="polite">
        {adult
          ? "Adult cat: closing one eye for over a year produced no detectable effect. The window had closed."
          : shift > 0.66
            ? "Large shift: most cortex cells now answer mainly to the open eye. The closure fell inside the sensitive window."
            : shift > 0.15
              ? "Partial shift: the closure only partly overlapped the window, or was short."
              : "Little or no shift: the closure fell outside the sensitive window."}
      </p>
    </Frame>
  );
}
