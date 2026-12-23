"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type World = "separate" | "shared";

// Hypothetical scores (percent correct), invented to show the logic. Not data from any study.
const SCORES: Record<World, { x: [number, number]; y: [number, number] }> = {
  // Task A depends on region X, task B on region Y.
  separate: { x: [38, 92], y: [93, 41] },
  // One shared system; task A is simply harder, so any damage hurts it more.
  shared: { x: [45, 84], y: [47, 82] },
};
const HEALTHY: [number, number] = [95, 96];

const W = 560;
const H = 240;
const PAD = { l: 44, r: 10, t: 16, b: 46 };

export function DoubleDissociation() {
  const [world, setWorld] = useState<World>("separate");
  const [second, setSecond] = useState(false);
  const s = SCORES[world];
  const groups: { label: string; v: [number, number] }[] = [
    { label: "Healthy", v: HEALTHY },
    { label: "Damage to X", v: s.x },
    ...(second ? [{ label: "Damage to Y", v: s.y }] : []),
  ];

  const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);
  const gw = (W - PAD.l - PAD.r) / 3;

  const verdict = !second
    ? "One patient: task A is impaired and task B is spared. That fits both worlds, so you cannot yet tell which is true."
    : world === "separate"
      ? "Double dissociation: damage to X hurts task A, damage to Y hurts task B. The crossing pattern is hard to explain by task difficulty, and points to separable systems."
      : "No crossing: both patients struggle more with task A. That fits one shared system in which task A is simply harder. No double dissociation.";

  return (
    <Frame
      title="Single versus double dissociation"
      caption="Hypothetical scores invented to show the logic, not data from any study. Switch between the two worlds with one patient, then add the second patient."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={world === "separate"} onClick={() => setWorld("separate")}>
          World 1: separate systems for A and B
        </Pill>
        <Pill active={world === "shared"} onClick={() => setWorld("shared")}>
          World 2: one system, task A is harder
        </Pill>
      </div>
      <label className="mt-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={second} onChange={(e) => setSecond(e.target.checked)} />
        Add a second patient, with damage to region Y
      </label>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Percent correct on task A and task B. ${groups.map((g) => `${g.label}: task A ${g.v[0]}, task B ${g.v[1]}`).join("; ")}.`}
      >
        {[0, 50, 100].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {groups.map((g, i) => {
          const gx = PAD.l + i * gw;
          return (
            <g key={g.label}>
              {g.v.map((v, j) => (
                <g key={j}>
                  <rect x={gx + gw * 0.18 + j * gw * 0.34} y={y(v)} width={gw * 0.28} height={y(0) - y(v)} fill={j === 0 ? C.a : C.b} />
                  <text x={gx + gw * 0.32 + j * gw * 0.34} y={y(v) - 5} textAnchor="middle" fontSize="11" fill="currentColor">
                    {v}
                  </text>
                </g>
              ))}
              <text x={gx + gw / 2} y={H - 26} textAnchor="middle" fontSize="12" fill="currentColor">
                {g.label}
              </text>
            </g>
          );
        })}
        <g transform={`translate(${PAD.l}, ${H - 10})`}>
          <rect width="10" height="10" y="-9" fill={C.a} />
          <text x="14" fontSize="11" fill={C.soft}>Task A</text>
          <rect x="70" width="10" height="10" y="-9" fill={C.b} />
          <text x="84" fontSize="11" fill={C.soft}>Task B</text>
        </g>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {verdict}
      </p>
    </Frame>
  );
}
