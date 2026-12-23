"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 300;

// Figures from two analyses of the same kind of study (false memory implantation).
// Scoboria, Wade, Lindsay and colleagues (2017): 8 studies, N = 423.
// Brewin and Andrews (2017): systematic review.
const LEVELS: { key: string; short: string; long: string; value: number; source: string }[] = [
  {
    key: "full",
    short: "Full memory",
    long: "Likely to be rated as a full memory of the false event",
    value: 15,
    source: "Brewin and Andrews 2017, about 15%",
  },
  {
    key: "coded",
    short: "Met seven criteria",
    long: "Classified as a false memory using seven coding criteria",
    value: 30.4,
    source: "Scoboria and colleagues 2017, 30.4% of 423",
  },
  {
    key: "recollective",
    short: "Some recollection",
    long: "Some recollective experience of the suggested event",
    value: 47,
    source: "Brewin and Andrews 2017, about 47% on average",
  },
  {
    key: "any",
    short: "Memory or partial acceptance",
    long: "Classified as a false memory, or accepted the event to some degree",
    value: 53.4,
    source: "Scoboria and colleagues 2017, 30.4% plus 23%",
  },
];

export function FalseMemoryDefinitions() {
  const [level, setLevel] = useState(0);
  const L = LEVELS[level];
  const filled = Math.round(L.value);
  const cols = 20;
  const cell = 26;
  const x0 = (W - cols * cell) / 2;
  const y0 = 70;

  return (
    <Frame
      title="How many people formed a false memory? It depends on the definition"
      caption="Real figures from two 2017 analyses of implantation studies, shown as dots out of 100 (each dot is one percentage point, rounded). Strict to loose definitions run from left to right. The two analyses used different studies and methods, so the levels are not one continuous scale."
    >
      <div className="flex flex-wrap gap-2">
        {LEVELS.map((l, k) => (
          <Pill key={l.key} active={level === k} onClick={() => setLevel(k)}>
            {l.short}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${L.long}: ${L.value}% (${L.source}). Shown as ${filled} of 100 dots filled.`}
      >
        <text x={W / 2} y={30} textAnchor="middle" fontSize="28" fontWeight="700" fill={C.bad}>
          {L.value}%
        </text>
        <text x={W / 2} y={52} textAnchor="middle" fontSize="13" fill="currentColor">
          {L.long}
        </text>
        {Array.from({ length: 100 }, (_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const on = i < filled;
          return (
            <circle
              key={i}
              cx={x0 + c * cell + cell / 2}
              cy={y0 + r * cell + cell / 2}
              r={9}
              fill={on ? C.bad : "none"}
              stroke={on ? C.bad : C.soft}
              strokeWidth={1.2}
              style={{ transition: "fill 300ms" }}
            />
          );
        })}
        <text x={W / 2} y={y0 + 5 * cell + 30} textAnchor="middle" fontSize="12" fill={C.soft}>
          Source: {L.source}
        </text>
      </svg>
    </Frame>
  );
}
