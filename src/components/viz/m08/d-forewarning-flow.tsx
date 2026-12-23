"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The conditional pattern from Wood and Quinn's (2003) two meta-analytic syntheses of forewarning.
// Involving topic with immediate outcomes, or appeal already delivered: defensive resistance.
// Less involving topic, before the appeal: preemptive agreement.
const W = 640;
const H = 200;

export function ForewarningFlow() {
  const [involving, setInvolving] = useState(true);
  const [delivered, setDelivered] = useState(false);
  const defensive = involving || delivered;

  const box = (x: number, y: number, w: number, label: string, on: boolean, colour: string) => (
    <g>
      <rect x={x} y={y} width={w} height="44" rx="8" fill={on ? colour : "none"} fillOpacity={on ? 0.18 : 0} stroke={on ? colour : C.grid} strokeWidth={on ? 2.5 : 1.5} />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fontSize="13" fill={on ? "currentColor" : C.soft} fontWeight={on ? 600 : 400}>
        {label}
      </text>
    </g>
  );

  return (
    <Frame
      title="What a warning does depends on the situation"
      caption="A summary diagram of the pattern reported by Wood and Quinn (2003). It shows the direction of the average effect, not its size, and individual people vary."
    >
      <div className="space-y-2 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-64 text-muted">Is the topic involving, with immediate outcomes for you?</span>
          <Pill active={involving} onClick={() => setInvolving(true)}>
            Yes
          </Pill>
          <Pill active={!involving} onClick={() => setInvolving(false)}>
            No
          </Pill>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-64 text-muted">Has the persuasive appeal been delivered yet?</span>
          <Pill active={delivered} onClick={() => setDelivered(true)}>
            Yes
          </Pill>
          <Pill active={!delivered} onClick={() => setDelivered(false)}>
            Not yet
          </Pill>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Warning given. Topic ${involving ? "involving" : "less involving"}, appeal ${delivered ? "delivered" : "not yet delivered"}. Result: ${defensive ? "defensive resistance" : "preemptive agreement"}.`}
      >
        {box(150, 10, 340, "Warning: someone will try to persuade you", true, C.a)}
        <line x1="320" y1="54" x2="320" y2="80" stroke={C.soft} strokeWidth="1.5" />
        <line x1="150" y1="80" x2="490" y2="80" stroke={C.soft} strokeWidth="1.5" />
        <line x1="150" y1="80" x2="150" y2="110" stroke={defensive ? C.b : C.grid} strokeWidth={defensive ? 3 : 1.5} />
        <line x1="490" y1="80" x2="490" y2="110" stroke={!defensive ? C.good : C.grid} strokeWidth={!defensive ? 3 : 1.5} />
        {box(30, 110, 240, "Defensive resistance", defensive, C.b)}
        {box(370, 110, 240, "Preemptive agreement", !defensive, C.good)}
        <text x="150" y="180" textAnchor="middle" fontSize="11" fill={C.soft}>
          bolster your own view, resist the message
        </text>
        <text x="490" y="180" textAnchor="middle" fontSize="11" fill={C.soft}>
          shift towards it before hearing it
        </text>
      </svg>
      <p className="mt-2 text-sm">
        {defensive
          ? "People focus on the threat to their attitude and defend it, strengthening their existing view and resisting the appeal."
          : "People move towards the expected position before the appeal arrives, apparently because being seen as gullible feels like a threat to their self-image."}
      </p>
    </Frame>
  );
}
