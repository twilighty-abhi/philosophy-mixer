"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// Darley and Batson (1973), 40 seminary students analysed. Share who offered any help, by hurry condition.
const ACTUAL = [
  { label: "Low hurry", value: 63 },
  { label: "Intermediate hurry", value: 45 },
  { label: "High hurry", value: 10 },
];

export function SamaritanHurry() {
  const [guess, setGuess] = useState([50, 50, 50]);
  const [shown, setShown] = useState(false);
  const W = 520;
  const H = 230;
  const PAD = { l: 40, r: 10, t: 14, b: 36 };
  const gw = (W - PAD.l - PAD.r) / 3;
  const bw = 54;
  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);

  return (
    <Frame
      title="Predict it: who stopped to help? (Darley and Batson 1973)"
      caption="Real data: 40 seminary students analysed across the three hurry conditions, so each bar rests on a small group. Only the hurry effect was statistically significant. Whether the talk was on the Good Samaritan (53% helped) or on seminary jobs (29%) was not a reliable difference in this sample."
    >
      <p className="text-sm text-muted">
        Students on their way to give a talk passed a man slumped in their path. Some were put under little time pressure, some under moderate pressure, and some were told they were late. Guess what share stopped to offer help in each group.
      </p>
      <div className="mt-3 space-y-2">
        {ACTUAL.map((a, i) => (
          <Slider
            key={a.label}
            label={`${a.label}: your guess`}
            value={guess[i]}
            min={0}
            max={100}
            step={1}
            format={(v) => `${v}%`}
            onChange={(v) => {
              setGuess((g) => g.map((x, k) => (k === i ? v : x)));
            }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setShown((s) => !s)} className="rounded-lg border border-foreground px-4 py-2 text-sm">
          {shown ? "Hide the real results" : "Show the real results"}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Your guess
        </span>
        {shown && (
          <span className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
            Actual share who helped
          </span>
        )}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Your guesses: ${ACTUAL.map((a, i) => `${a.label} ${guess[i]}%`).join(", ")}.${shown ? ` Actual: ${ACTUAL.map((a) => `${a.label} ${a.value}%`).join(", ")}.` : " Actual results hidden."}`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {ACTUAL.map((a, i) => {
          const cx = PAD.l + gw * i + gw / 2;
          const bars = shown ? [{ v: guess[i], c: C.b }, { v: a.value, c: C.a }] : [{ v: guess[i], c: C.b }];
          const x0 = cx - (bw * bars.length) / 2;
          return (
            <g key={a.label}>
              {bars.map((b, k) => (
                <g key={k}>
                  <rect x={x0 + k * bw + 3} y={y(b.v)} width={bw - 6} height={H - PAD.b - y(b.v)} rx="3" fill={b.c} />
                  <text x={x0 + k * bw + bw / 2} y={y(b.v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                    {b.v}%
                  </text>
                </g>
              ))}
              <text x={cx} y={H - 12} textAnchor="middle" fontSize="12" fill={C.soft}>
                {a.label}
              </text>
            </g>
          );
        })}
      </svg>
      {shown && (
        <p className="mt-2 text-sm">
          Overall, 16 of the 40 students (40%) offered some help. Being in a hurry made the big difference. Scores on measures of religiosity did not predict who helped.
        </p>
      )}
    </Frame>
  );
}
