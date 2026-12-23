"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Schematic of the mental-model account of the continued influence effect (Johnson and Seifert 1994 style
// warehouse-fire story). Not data: it shows the explanation, not measured results.
type Cond = "report" | "retract" | "replace";

const CONDS: { id: Cond; label: string }[] = [
  { id: "report", label: "1. Original report" },
  { id: "retract", label: "2. Retraction only" },
  { id: "replace", label: "3. Retraction plus alternative" },
];

const W = 640;
const H = 250;
const BOX = { w: 150, h: 64 };

export function CorrectionGap() {
  const [cond, setCond] = useState<Cond>("report");

  const nodes = [
    { x: 20, label: ["Fire breaks out", "in a warehouse"] },
    { x: 245, label: [] as string[] },
    { x: 470, label: ["Thick, black", "smoke"] },
  ];
  const yMid = 80;

  const slot =
    cond === "report"
      ? { lines: ["Paint and gas", "cylinders stored inside"], stroke: C.b, dash: undefined, text: "currentColor" }
      : cond === "retract"
        ? { lines: ["? (retracted:", "no paint or cylinders)"], stroke: C.bad, dash: "6 5", text: C.soft }
        : { lines: ["New cause offered", "that explains the smoke"], stroke: C.good, dash: undefined, text: "currentColor" };

  const answer =
    cond === "report"
      ? "\"The paint and gas cylinders.\" The story hangs together."
      : cond === "retract"
        ? "Many people still say \"the paint\". The retraction removed the cause but left a hole, and the old cause is the only thing on hand to fill it."
        : "People can now answer without the false cause. In Johnson and Seifert's study, the retracted cause kept turning up in answers unless an alternative cause was supplied.";

  return (
    <Frame
      title="Why a retraction leaves a gap"
      caption="A schematic of the leading explanation, not data. People build a mental model of what happened. Pulling out a cause without replacing it leaves the model incomplete, so the retracted cause keeps being used to explain what still needs explaining."
    >
      <div className="flex flex-wrap gap-2">
        {CONDS.map((c) => (
          <Pill key={c.id} active={cond === c.id} onClick={() => setCond(c.id)}>
            {c.label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`A causal chain: fire, then ${slot.lines.join(" ")}, then thick smoke. Question: why was there so much smoke? ${answer}`}
      >
        <defs>
          <marker id="cg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {nodes.map((n, k) => {
          const isSlot = k === 1;
          return (
            <g key={k}>
              <rect
                x={n.x}
                y={yMid - BOX.h / 2}
                width={BOX.w}
                height={BOX.h}
                rx="8"
                fill="none"
                stroke={isSlot ? slot.stroke : C.soft}
                strokeWidth={isSlot ? 2.5 : 1.5}
                strokeDasharray={isSlot ? slot.dash : undefined}
              >
                {isSlot && cond === "retract" && (
                  <animate attributeName="stroke-opacity" values="1;0.25;1" dur="1.6s" repeatCount="indefinite" />
                )}
              </rect>
              {(isSlot ? slot.lines : n.label).map((l, j) => (
                <text key={j} x={n.x + BOX.w / 2} y={yMid - 4 + j * 17} textAnchor="middle" fontSize="13" fill={isSlot ? slot.text : "currentColor"}>
                  {l}
                </text>
              ))}
            </g>
          );
        })}
        <line x1={20 + BOX.w} x2={245 - 4} y1={yMid} y2={yMid} stroke={C.soft} strokeWidth="1.5" markerEnd="url(#cg-arrow)" />
        <line x1={245 + BOX.w} x2={470 - 4} y1={yMid} y2={yMid} stroke={C.soft} strokeWidth="1.5" markerEnd="url(#cg-arrow)" />
        {cond === "retract" && (
          <path d="M 320 175 C 320 150, 320 140, 320 116" fill="none" stroke={C.b} strokeDasharray="3 4" strokeWidth="1.5" markerEnd="url(#cg-arrow)" />
        )}
        {cond === "retract" && (
          <text x="320" y="192" textAnchor="middle" fontSize="12" fill={C.b}>
            the old cause creeps back in to fill the gap
          </text>
        )}
        <text x={W / 2} y={H - 18} textAnchor="middle" fontSize="13" fill={C.soft}>
          Later question: &quot;Why was there so much smoke?&quot;
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {answer}
      </p>
    </Frame>
  );
}
