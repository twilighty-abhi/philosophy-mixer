"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Idealised normal curves. Only the two shifts come from a study: Webb and Sheeran (2006),
// 47 experimental tests, intention change d = 0.66 and behaviour change d = 0.36.
type View = "before" | "after" | "full";

const W = 640;
const ROW = 120;
const PAD = { l: 110, r: 16, t: 10 };
const LIM = 3.4;
const D_INT = 0.66;
const D_BEH = 0.36;

export function IntentionBehaviourGap() {
  const [view, setView] = useState<View>("before");
  const dInt = view === "before" ? 0 : D_INT;
  const dBeh = view === "before" ? 0 : view === "full" ? D_INT : D_BEH;

  const H = PAD.t + ROW * 2 + 24;
  const x = (v: number) => PAD.l + ((v + LIM) / (2 * LIM)) * (W - PAD.l - PAD.r);
  const peak = 1 / Math.sqrt(2 * Math.PI);
  const curve = (mu: number, top: number) => {
    const base = top + ROW - 22;
    const pts: string[] = [];
    for (let v = -LIM; v <= LIM + 1e-9; v += 0.05) {
      const dens = Math.exp(-((v - mu) ** 2) / 2) * peak;
      pts.push(`${x(v).toFixed(1)},${(base - (dens / peak) * (ROW - 36)).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const rows = [
    { name: "Intention", d: dInt, top: PAD.t },
    { name: view === "full" ? "Behaviour (if no leak)" : "Behaviour", d: dBeh, top: PAD.t + ROW },
  ];

  return (
    <Frame
      title="The intention-behaviour gap: a shift that shrinks"
      caption="Idealised bell curves, not real data. Only the two shifts come from a study: across 47 experiments (Webb and Sheeran 2006), interventions moved intentions by d = 0.66 but behaviour by only d = 0.36. The 'no leak' view is hypothetical, for comparison."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "before"} onClick={() => setView("before")}>
          Before the intervention
        </Pill>
        <Pill active={view === "after"} onClick={() => setView("after")}>
          After: what the experiments found
        </Pill>
        <Pill active={view === "full"} onClick={() => setView("full")}>
          Hypothetical: no leak
        </Pill>
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.b }} />
          Comparison group
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: C.a }} />
          Intervention group
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Two pairs of bell curves. Intention: the intervention group is shifted by d = ${dInt.toFixed(2)}. Behaviour: shifted by d = ${dBeh.toFixed(2)}${view === "full" ? " (hypothetical)" : ""}.`}
      >
        {rows.map((r) => {
          const base = r.top + ROW - 22;
          return (
            <g key={r.name}>
              <text x={PAD.l - 12} y={base - 30} textAnchor="end" fontSize="13" fontWeight="600" fill="currentColor">
                {r.name.split(" (")[0]}
              </text>
              {r.name.includes("(") && (
                <text x={PAD.l - 12} y={base - 14} textAnchor="end" fontSize="11" fill={C.soft}>
                  if no leak
                </text>
              )}
              <text x={PAD.l - 12} y={base + 2} textAnchor="end" fontSize="12" fill={C.soft}>
                d = {r.d.toFixed(2)}
              </text>
              <line x1={PAD.l} x2={W - PAD.r} y1={base} y2={base} stroke={C.grid} />
              <polyline points={curve(-r.d / 2, r.top)} fill={C.b} fillOpacity={0.15} stroke={C.b} strokeWidth={2} />
              <polyline points={curve(r.d / 2, r.top)} fill={C.a} fillOpacity={0.15} stroke={C.a} strokeWidth={2} strokeDasharray={view === "full" && r.name !== "Intention" ? "6 4" : undefined} />
            </g>
          );
        })}
        <text x={W - PAD.r} y={H - 6} textAnchor="end" fontSize="12" fill={C.soft}>
          stronger intention / more of the behaviour →
        </text>
      </svg>
      <p className="mt-2 text-sm">
        {view === "before" && "Both groups start the same. Press the next button to apply the intervention."}
        {view === "after" && "Intentions moved a lot. Behaviour moved too, which shows intentions matter, but by roughly half as much: part of the change leaked away between deciding and doing."}
        {view === "full" && "If every bit of the change in intention carried through, behaviour would shift as far as intention did. The experiments found much less."}
      </p>
    </Frame>
  );
}
