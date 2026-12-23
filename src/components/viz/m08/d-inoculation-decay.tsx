"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Illustrative shapes of the pattern in Maertens and colleagues (2021): with regular testing
// (Experiment 1) the effect stayed stable for at least 3 months; without regular testing
// (Experiment 2) it decayed significantly over 2 months and was no longer significant.
// The heights are not the measured effect sizes, which the abstract does not give.
const WEEKS = 13;
const W = 640;
const H = 260;
const PAD = { l: 48, r: 16, t: 16, b: 38 };
const TESTS = [0, 2, 4, 6, 8, 10, 13]; // illustrative spacing of the regular tests

const regular = () => 1;
const none = (w: number) => Math.exp(-w / 4);

type Show = "both" | "regular" | "none";

export function InoculationDecay() {
  const [show, setShow] = useState<Show>("both");
  const [week, setWeek] = useState(8);
  const x = (w: number) => PAD.l + (w / WEEKS) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const line = (f: (w: number) => number, max: number) =>
    Array.from({ length: Math.round(max * 10) + 1 }, (_, i) => i / 10)
      .map((w) => `${x(w)},${y(f(w))}`)
      .join(" ");
  const noneMax = 9;
  const atNone = week <= noneMax ? none(week) : null;

  return (
    <Frame
      title="Does the protection last? Inoculation over time"
      caption="Illustrative shapes, not measured values. They follow the pattern reported by Maertens and colleagues (2021): stable for at least 3 months when people were tested at regular intervals (Experiment 1), and significant decay over 2 months, to a non-significant effect, when they were not (Experiment 2). The spacing of the test sessions shown is also illustrative."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={show === "both"} onClick={() => setShow("both")}>
          Both experiments
        </Pill>
        <Pill active={show === "regular"} onClick={() => setShow("regular")}>
          With regular testing
        </Pill>
        <Pill active={show === "none"} onClick={() => setShow("none")}>
          Without regular testing
        </Pill>
      </div>
      <div className="mt-3">
        <Slider label="Weeks after playing" value={week} min={0} max={WEEKS} step={1} onChange={setWeek} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Inoculation effect over ${WEEKS} weeks. At week ${week}, with regular testing the effect is still at its starting level${
          atNone !== null ? `; without regular testing it has fallen to about ${Math.round(atNone * 100)}% of its starting level in this illustration` : "; the no-testing experiment ran for about 2 months only"
        }.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        {[0, 4, 8, 13].map((w) => (
          <text key={w} x={x(w)} y={H - 14} textAnchor={w === 0 ? "start" : w === WEEKS ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {w === 0 ? "just played" : w === 4 ? "1 month" : w === 8 ? "2 months" : "3 months"}
          </text>
        ))}
        <text x={PAD.l} y={PAD.t - 4} fontSize="11" fill={C.soft}>
          share of the starting effect
        </text>
        {show !== "none" && (
          <g>
            <polyline fill="none" stroke={C.a} strokeWidth="3" points={line(regular, WEEKS)} />
            {TESTS.map((w) => (
              <circle key={w} cx={x(w)} cy={y(1)} r="5" fill={C.a} />
            ))}
          </g>
        )}
        {show !== "regular" && <polyline fill="none" stroke={C.b} strokeWidth="3" strokeDasharray="6 4" points={line(none, noneMax)} />}
        <line x1={x(week)} x2={x(week)} y1={PAD.t} y2={H - PAD.b} stroke="currentColor" opacity="0.4" />
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.a }} />
          Tested at regular intervals (dots mark tests)
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.b }} />
          No regular testing
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">
        The study does not say why the two differ. One possibility is that each test acted as a reminder, but the abstract does not test that, so treat it as an open
        question.
      </p>
    </Frame>
  );
}
