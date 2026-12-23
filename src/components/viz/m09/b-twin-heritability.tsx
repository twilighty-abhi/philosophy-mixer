"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Real estimates from lesson w3-l2: McGuffin and colleagues 2003, Kieseppä and colleagues 2004.
const EST = [
  { who: "McGuffin and colleagues 2003", pairs: 67, est: 85, lo: 73, hi: 93, colour: C.a },
  { who: "Kieseppä and colleagues 2004", pairs: 38, est: 93, lo: 69, hi: 100, colour: C.b },
];

const W = 640;
const H = 170;
const PAD = { l: 200, r: 36, t: 16, b: 36 };
const x = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);
const rowH = (H - PAD.t - PAD.b) / EST.length;

export function BipolarTwinHeritability() {
  const [showCI, setShowCI] = useState(false);

  return (
    <Frame
      title="Twin heritability of bipolar disorder: two estimates"
      caption="Real estimates from two twin studies. The bars show 95% confidence intervals: the range of values the data are reasonably consistent with. The study with fewer twin pairs has the higher point estimate but a much wider interval."
    >
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={showCI} onChange={(e) => setShowCI(e.target.checked)} />
        Show the 95% confidence intervals
      </label>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Heritability estimates. ${EST.map((e) => `${e.who}, ${e.pairs} twin pairs: ${e.est}%${showCI ? `, interval ${e.lo} to ${e.hi}%` : ""}`).join(". ")}.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        <text x={(PAD.l + W - PAD.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          heritability estimate
        </text>
        {EST.map((e, i) => {
          const cy = PAD.t + rowH * i + rowH / 2;
          return (
            <g key={e.who}>
              <text x={PAD.l - 10} y={cy - 2} textAnchor="end" fontSize="12" fill="currentColor">
                {e.who}
              </text>
              <text x={PAD.l - 10} y={cy + 13} textAnchor="end" fontSize="11" fill={C.soft}>
                {e.pairs} twin pairs
              </text>
              <g opacity={showCI ? 1 : 0} style={{ transition: "opacity 500ms" }}>
                <line x1={x(e.lo)} x2={x(e.hi)} y1={cy} y2={cy} stroke={e.colour} strokeWidth="8" strokeLinecap="round" opacity={0.35} />
                <text x={x(e.lo) - 6} y={cy + 4} textAnchor="end" fontSize="11" fill={C.soft}>
                  {e.lo}
                </text>
                <text x={x(e.hi) + 8} y={cy + 4} textAnchor="start" fontSize="11" fill={C.soft}>
                  {e.hi}
                </text>
              </g>
              <circle cx={x(e.est)} cy={cy} r="7" fill={e.colour} />
              <text x={x(e.est)} y={cy - 12} textAnchor="middle" fontSize="12" fontWeight={700} fill="currentColor">
                {e.est}%
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {showCI
          ? "The 38-pair study's interval runs from 69% to 100%, about one and a half times as wide as the 67-pair study's 73% to 93% (31 points against 20). A higher number from a smaller study is not stronger evidence."
          : "Looking only at the dots, the second study seems to show higher heritability. Turn on the intervals to see how precise each estimate is."}
      </p>
    </Frame>
  );
}
