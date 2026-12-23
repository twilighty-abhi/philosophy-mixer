"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Shapes sketched from the verbal summary of Stone, Schwartz, Broderick and Deaton (2010),
// a 2008 US survey of 340,847 people. The paper's numbers are not used: only the direction
// and rough shape of each curve, so the vertical axis has no units.
type Key = "global" | "stress" | "anger" | "worry" | "sadness";

const MEASURES: Record<Key, { label: string; f: (a: number) => number; text: string }> = {
  global: {
    label: "Overall life evaluation",
    f: (a) => 0.45 + 0.00028 * (a - 50) ** 2,
    text: "Generally U-shaped, rising after about age 50. Positive feelings followed a similar U.",
  },
  stress: {
    label: "Stress",
    f: (a) => (a < 22 ? 0.85 : 0.2 + 0.65 * Math.exp(-(a - 22) / 22)),
    text: "Declined steeply from the early twenties onward.",
  },
  anger: {
    label: "Anger",
    f: (a) => (a < 22 ? 0.7 : 0.15 + 0.55 * Math.exp(-(a - 22) / 20)),
    text: "Like stress, declined steeply from the early twenties.",
  },
  worry: {
    label: "Worry",
    f: (a) => (a < 55 ? 0.7 : 0.7 - 0.012 * (a - 55)),
    text: "Stayed high through middle age, then declined.",
  },
  sadness: {
    label: "Sadness",
    f: () => 0.4,
    text: "Essentially flat across ages.",
  },
};

const W = 640;
const H = 220;
const PAD = { l: 44, r: 14, t: 14, b: 34 };
const A0 = 18;
const A1 = 85;

export function WellbeingShapes() {
  const [k, setK] = useState<Key>("global");
  const m = MEASURES[k];
  const x = (a: number) => PAD.l + ((a - A0) / (A1 - A0)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const pts: string[] = [];
  for (let a = A0; a <= A1; a += 0.5) pts.push(`${x(a)},${y(m.f(a))}`);
  return (
    <Frame
      title="What happens to wellbeing with age depends on what you measure"
      caption="Shapes sketched from the written summary of Stone and colleagues (2010), a one-time US survey of 340,847 people in 2008. No numbers from the paper are plotted, so the vertical axis has no units. Because it is a snapshot of different people, it cannot show how any one person changes."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MEASURES) as Key[]).map((key) => (
          <Pill key={key} active={key === k} onClick={() => setK(key)}>
            {MEASURES[key].label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Sketch of ${m.label.toLowerCase()} by age: ${m.text}`}
      >
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
        ))}
        <text x={PAD.l - 8} y={y(0.95)} textAnchor="end" fontSize="11" fill={C.soft}>
          more
        </text>
        <text x={PAD.l - 8} y={y(0.05)} textAnchor="end" fontSize="11" fill={C.soft}>
          less
        </text>
        {[20, 30, 40, 50, 60, 70, 80].map((a) => (
          <text key={a} x={x(a)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {a}
          </text>
        ))}
        <line x1={x(50)} x2={x(50)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} strokeDasharray="4 4" />
        <polyline fill="none" stroke={k === "global" ? C.good : C.b} strokeWidth="3" points={pts.join(" ")} />
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        <strong>{m.label}:</strong> {m.text}
      </p>
    </Frame>
  );
}
