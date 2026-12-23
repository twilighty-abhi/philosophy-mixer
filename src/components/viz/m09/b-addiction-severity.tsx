"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// The DSM-5 severity bands for substance use disorder, as described in lesson w4-l1.
// A teaching scale, not a screening tool.
const BANDS = [
  { lo: 0, hi: 1, label: "Below the threshold", colour: C.soft },
  { lo: 2, hi: 3, label: "Mild", colour: C.good },
  { lo: 4, hi: 5, label: "Moderate", colour: C.b },
  { lo: 6, hi: 11, label: "Severe", colour: C.bad },
];

const W = 640;
const H = 110;
const PAD = { l: 16, r: 16 };
const cell = (W - PAD.l - PAD.r) / 12;

export function AddictionSeverityScale() {
  const [n, setN] = useState(3);
  const band = BANDS.find((b) => n >= b.lo && n <= b.hi) ?? BANDS[0];

  return (
    <Frame
      title="One diagnosis, graded by severity"
      caption="DSM-5 counts how many of the eleven criteria are met. The bands shown are confirmed for alcohol use disorder; secondary sources say other substances use the same bands. A teaching scale, not a screening tool: diagnosis requires a qualified clinician."
    >
      <Slider label="Criteria met (of 11)" value={n} min={0} max={11} step={1} onChange={setN} />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Severity scale from 0 to 11 criteria. ${n} criteria selected, which falls in the band: ${band.label}.`}
      >
        {Array.from({ length: 12 }, (_, i) => {
          const b = BANDS.find((bb) => i >= bb.lo && i <= bb.hi) ?? BANDS[0];
          const on = i <= n;
          return (
            <g key={i}>
              <rect
                x={PAD.l + i * cell + 2}
                y={20}
                width={cell - 4}
                height={40}
                rx={6}
                fill={b.colour}
                opacity={on ? 0.85 : 0.15}
                style={{ transition: "opacity 250ms" }}
              />
              <text x={PAD.l + i * cell + cell / 2} y={45} textAnchor="middle" fontSize="13" fill={on && i > 0 ? "#fff" : "currentColor"}>
                {i}
              </text>
            </g>
          );
        })}
        {BANDS.map((b) => {
          const x1 = PAD.l + b.lo * cell + 2;
          const x2 = PAD.l + (b.hi + 1) * cell - 2;
          return (
            <g key={b.label}>
              <line x1={x1} x2={x2} y1={72} y2={72} stroke={b.colour} strokeWidth="3" />
              <text x={(x1 + x2) / 2} y={92} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={b === band ? 700 : 400}>
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {n} of 11 criteria: <strong style={{ color: band === BANDS[0] ? undefined : band.colour }}>{band.label}</strong>.{" "}
        {n < 2
          ? "Fewer than two criteria does not meet the definition."
          : n <= 3
            ? "Two or three criteria is mild."
            : n <= 5
              ? "Four or five criteria is moderate."
              : "Six or more criteria is severe."}{" "}
        <span className="text-muted">Two people in the same band can meet quite different criteria.</span>
      </p>
    </Frame>
  );
}
