"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A diagram of a theory (Brewin, Dalgleish and Joseph 1996), using an invented example.
// It shows what the theory proposes; it is not evidence that the theory is right.
const CUES = [
  { id: "sound", cue: "A sudden screech of tyres on the street", fragment: "Sound of brakes" },
  { id: "light", cue: "Bright headlights at night", fragment: "Glare of headlights" },
  { id: "smell", cue: "A smell of burning", fragment: "Smell of smoke" },
];

const W = 640;
const H = 250;
const FX = 130;
const TX = 470;
const fy = (i: number) => 60 + i * 62;

export function TraumaDualRepresentation() {
  const [linked, setLinked] = useState(false);
  const [cue, setCue] = useState<string | null>(null);
  const idx = CUES.findIndex((c) => c.id === cue);
  const active = idx >= 0 ? CUES[idx] : null;

  const outcome = !active
    ? "Choose a reminder to see what the theory predicts."
    : linked
      ? `The "${active.fragment.toLowerCase()}" fragment is linked to the contextual memory, so it comes with its time and place. It is recognised as a memory of something in the past that is over.`
      : `The "${active.fragment.toLowerCase()}" fragment fires on its own, with no link to when and where. On the theory, this is an intrusion: it feels as if it is happening now.`;

  return (
    <Frame
      title="Dual representation theory: two ways one event is stored"
      caption="A diagram of a theory, using an invented example of a car accident. It shows what the theory proposes, not evidence that it is correct; its evidence status was not reviewed for this course."
    >
      <div className="flex flex-wrap items-center gap-2">
        {CUES.map((c) => (
          <Pill key={c.id} active={cue === c.id} onClick={() => setCue(c.id)}>
            {c.cue}
          </Pill>
        ))}
      </div>
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={linked} onChange={(e) => setLinked(e.target.checked)} />
        Fragments linked to their context (the state therapies aim for, on this theory)
      </label>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Diagram: sensory fragments on the left, contextual memory on the right. Fragments are ${linked ? "linked" : "not linked"} to context.${active ? ` Reminder presented: ${active.cue}.` : ""}`}
      >
        <text x={FX} y={24} textAnchor="middle" fontSize="13" fontWeight={700} fill="currentColor">
          Sensory (verbatim) memory
        </text>
        <text x={FX} y={40} textAnchor="middle" fontSize="11" fill={C.soft}>
          vivid fragments, triggered automatically
        </text>
        <text x={TX} y={24} textAnchor="middle" fontSize="13" fontWeight={700} fill="currentColor">
          Contextual memory
        </text>
        <text x={TX} y={40} textAnchor="middle" fontSize="11" fill={C.soft}>
          a record with time and place, in words
        </text>
        {/* timeline */}
        <line x1={TX - 140} x2={TX + 140} y1={fy(1) + 16} y2={fy(1) + 16} stroke={C.soft} strokeWidth="2" />
        {["two years ago", "last year", "today"].map((l, i) => (
          <g key={l}>
            <circle cx={TX - 120 + i * 120} cy={fy(1) + 16} r="4" fill={C.soft} />
            <text x={TX - 120 + i * 120} y={fy(1) + 36} textAnchor="middle" fontSize="11" fill={C.soft}>
              {l}
            </text>
          </g>
        ))}
        <rect x={TX - 190} y={fy(1) - 26} width={140} height={30} rx={6} fill={C.a} opacity={0.15} stroke={C.a} />
        <text x={TX - 120} y={fy(1) - 7} textAnchor="middle" fontSize="11" fill="currentColor">
          the accident: then, there
        </text>
        {CUES.map((c, i) => {
          const on = c.id === cue;
          const col = on ? (linked ? C.good : C.bad) : C.soft;
          return (
            <g key={c.id}>
              <rect x={FX - 85} y={fy(i) - 18} width={170} height={36} rx={18} fill={col} opacity={on ? 0.25 : 0.1} stroke={col} strokeWidth={on ? 2 : 1} />
              <text x={FX} y={fy(i) + 4} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={on ? 700 : 400}>
                {c.fragment}
              </text>
              {linked && (
                <line x1={FX + 85} y1={fy(i)} x2={TX - 190} y2={fy(1) - 11} stroke={C.good} strokeWidth={on ? 2.5 : 1} opacity={on ? 1 : 0.4} strokeDasharray={on ? undefined : "4 4"} />
              )}
            </g>
          );
        })}
        {active && !linked && (
          <text x={W / 2 - 20} y={H - 12} textAnchor="middle" fontSize="13" fontWeight={700} fill={C.bad}>
            feels like now
          </text>
        )}
        {active && linked && (
          <text x={W / 2 - 20} y={H - 12} textAnchor="middle" fontSize="13" fontWeight={700} fill={C.good}>
            remembered as then
          </text>
        )}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {outcome}
      </p>
    </Frame>
  );
}
