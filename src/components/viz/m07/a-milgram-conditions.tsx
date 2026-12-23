"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real data. Counts of 40 participants who went to the maximum shock, as given in the
// research brief: Milgram (1963) and the condition table in Haslam, Loughnan and Perry (2014).
const CONDITIONS = [
  { key: "base", label: "First published study (1963)", short: "First study", obeyed: 26, note: "The learner was in another room. This is the famous 65%." },
  { key: "close", label: "Learner physically close", short: "Learner close", obeyed: 16, note: "The learner was close to the teacher instead of in another room." },
  { key: "touch", label: "Teacher had to touch the learner", short: "Touch", obeyed: 12, note: "The teacher had to touch the learner's hand to the shock plate." },
  { key: "absent", label: "Experimenter absent", short: "No experimenter", obeyed: 9, note: "The experimenter was absent from the room." },
  { key: "peers", label: "Other teachers refused", short: "Peers rebel", obeyed: 4, note: "Other people in the teacher role refused to go on." },
  { key: "free", label: "Teacher chose the shock level", short: "Free choice", obeyed: 1, note: "Teachers could pick any shock level they liked." },
];
const N = 40;
const OVERALL = 43.6; // 21 analysable conditions, 740 participants (Haslam, Loughnan and Perry 2014)

const W = 640;
const GH = 120;
const BH = 250;
const PAD = { l: 132, r: 56, t: 10, b: 28 };

export function MilgramConditions() {
  const [key, setKey] = useState("base");
  const c = CONDITIONS.find((d) => d.key === key) ?? CONDITIONS[0];
  const share = (c.obeyed / N) * 100;
  const fmt = (v: number) => (Number.isInteger(v) ? `${v}%` : `${v.toFixed(1)}%`);

  const x = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);
  const rowH = (BH - PAD.t - PAD.b) / CONDITIONS.length;

  return (
    <Frame
      title="Explore: how the set-up changed obedience"
      caption="Real data: the number of 40 participants in each condition who went all the way to 450 volts. Across 21 analysable conditions with 740 participants, the overall rate was 43.6% (Haslam, Loughnan and Perry 2014). Milgram ran other conditions not shown here."
    >
      <div className="flex flex-wrap gap-2">
        {CONDITIONS.map((d) => (
          <Pill key={d.key} active={key === d.key} onClick={() => setKey(d.key)}>
            {d.short}
          </Pill>
        ))}
      </div>

      <p className="mt-3 text-sm">
        <strong>{c.label}.</strong> <span className="text-muted">{c.note}</span>
      </p>

      <svg
        viewBox={`0 0 ${W} ${GH}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`${c.label}: ${c.obeyed} of 40 participants went to the maximum shock, ${fmt(share)}.`}
      >
        {Array.from({ length: N }, (_, i) => {
          const col = i % 20;
          const row = Math.floor(i / 20);
          const on = i < c.obeyed;
          return (
            <g key={i} transform={`translate(${22 + col * 30}, ${22 + row * 46})`}>
              <circle cx={0} cy={-6} r={6} fill={on ? C.bad : "none"} stroke={on ? C.bad : C.soft} strokeWidth="1.5" />
              <path d="M -9 14 Q 0 -2 9 14 Z" fill={on ? C.bad : "none"} stroke={on ? C.bad : C.soft} strokeWidth="1.5" />
            </g>
          );
        })}
        <text x={10} y={GH - 6} fontSize="12" fill="currentColor">
          <tspan fill={C.bad} fontWeight="700">
            {c.obeyed} of 40
          </tspan>{" "}
          went to 450 volts ({fmt(share)}). <tspan fill={C.soft}>Outlined figures stopped at some point.</tspan>
        </text>
      </svg>

      <svg
        viewBox={`0 0 ${W} ${BH}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Obedience by condition: ${CONDITIONS.map((d) => `${d.short} ${d.obeyed} of 40`).join(", ")}. Overall across 21 conditions: 43.6%.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t} y2={BH - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={BH - PAD.b + 16} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {CONDITIONS.map((d, i) => {
          const v = (d.obeyed / N) * 100;
          const yy = PAD.t + i * rowH;
          const on = d.key === key;
          return (
            <g key={d.key} style={{ cursor: "pointer" }} onClick={() => setKey(d.key)}>
              <text x={PAD.l - 8} y={yy + rowH / 2 + 4} textAnchor="end" fontSize="12" fill="currentColor" fontWeight={on ? 700 : 400}>
                {d.short}
              </text>
              <rect x={x(0)} y={yy + 6} width={Math.max(2, x(v) - x(0))} height={rowH - 12} rx="3" fill={on ? C.bad : C.a} opacity={on ? 1 : 0.7} />
              <text x={x(v) + 6} y={yy + rowH / 2 + 4} fontSize="12" fill="currentColor">
                {d.obeyed}/40
              </text>
            </g>
          );
        })}
        <line x1={x(OVERALL)} x2={x(OVERALL)} y1={PAD.t} y2={BH - PAD.b} stroke={C.b} strokeWidth="2" strokeDasharray="5 4" />
        <text x={x(OVERALL) + 4} y={BH - 4} fontSize="11" fill={C.b}>
          overall 43.6%
        </text>
      </svg>
    </Frame>
  );
}
