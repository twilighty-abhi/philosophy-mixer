"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real data: Festinger and Carlsmith (1959), mean rating of how enjoyable the dull task was
// (0 = neutral). 60 participants analysed.
const GROUPS = [
  { key: "control", label: "Control (no lie)", value: -0.45 },
  { key: "twenty", label: "Paid $20 to lie", value: -0.05 },
  { key: "one", label: "Paid $1 to lie", value: 1.35 },
];

const W = 640;
const H = 210;
const PAD = { l: 140, r: 40, t: 16, b: 34 };
const MIN = -1;
const MAX = 2;

export function DissonanceRatings() {
  const [guess, setGuess] = useState<string | null>(null);
  const x = (v: number) => PAD.l + ((v - MIN) / (MAX - MIN)) * (W - PAD.l - PAD.r);
  const rowH = (H - PAD.t - PAD.b) / GROUPS.length;
  const shown = guess !== null;

  return (
    <Frame
      title="Predict, then check: who said the boring task was enjoyable?"
      caption="Real data from Festinger and Carlsmith (1959): average rating of how enjoyable the task was, where 0 is neutral; 60 men analysed. The $1 group differed significantly from control and from the $20 group; the $20 group did not differ significantly from control."
    >
      <p className="text-sm">After doing a deliberately dull task, which group later rated the task as most enjoyable?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {GROUPS.map((g) => (
          <Pill key={g.key} active={guess === g.key} onClick={() => setGuess(g.key)}>
            {g.label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          shown
            ? `Enjoyment ratings: ${GROUPS.map((g) => `${g.label} ${g.value}`).join(", ")}.`
            : "Chart hidden until you make a prediction."
        }
      >
        {[-1, -0.5, 0, 0.5, 1, 1.5, 2].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={H - PAD.b} stroke={g === 0 ? "currentColor" : C.grid} strokeWidth={g === 0 ? 1.5 : 1} />
            <text x={x(g)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g > 0 ? `+${g}` : g}
            </text>
          </g>
        ))}
        <text x={x(MIN)} y={H - 4} fontSize="11" fill={C.soft}>
          less enjoyable
        </text>
        <text x={x(MAX)} y={H - 4} textAnchor="end" fontSize="11" fill={C.soft}>
          more enjoyable
        </text>
        {GROUPS.map((g, i) => {
          const yy = PAD.t + i * rowH;
          const x0 = x(Math.min(0, g.value));
          const w = Math.abs(x(g.value) - x(0));
          const colour = g.key === "one" ? C.b : C.a;
          return (
            <g key={g.key}>
              <text x={PAD.l - 8} y={yy + rowH / 2 + 4} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={guess === g.key ? 700 : 400}>
                {g.label}
              </text>
              {shown ? (
                <>
                  <rect x={x0} y={yy + 8} width={Math.max(2, w)} height={rowH - 16} rx="3" fill={colour} />
                  <text
                    x={g.value >= 0 ? x(g.value) + 6 : x(g.value) - 6}
                    y={yy + rowH / 2 + 4}
                    textAnchor={g.value >= 0 ? "start" : "end"}
                    fontSize="12"
                    fill="currentColor"
                  >
                    {g.value > 0 ? `+${g.value}` : g.value}
                  </text>
                </>
              ) : (
                <rect x={x(-0.5)} y={yy + 8} width={x(1.5) - x(-0.5)} height={rowH - 16} rx="3" fill="none" stroke={C.soft} strokeDasharray="4 3" />
              )}
            </g>
          );
        })}
      </svg>
      {shown && (
        <p className="mt-2 text-sm">
          {guess === "one"
            ? "Right. The people paid only $1 rated the task most enjoyable. "
            : "Most people guess this. In fact the $1 group rated the task most enjoyable. "}
          <span className="text-muted">
            $20 was plenty of reason to tell a small lie. $1 was not, so, on Festinger&apos;s account, the $1 group eased the clash by deciding the task had not been so bad.
          </span>
        </p>
      )}
    </Frame>
  );
}
