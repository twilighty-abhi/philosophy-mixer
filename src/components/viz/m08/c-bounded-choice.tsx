"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Schematic of Lalich's (2004) bounded choice: four dimensions that together narrow the options a member
// can see as real. The narrowing amounts are invented for illustration.
const DIMS = [
  { id: "leader", name: "Charismatic leader", note: "A leader presented as uniquely authoritative, whose word carries more weight than anyone else's." },
  { id: "belief", name: "Transcendent belief system", note: "A belief system treated as beyond question, which places the doctrine above the person." },
  { id: "control", name: "Systems of control", note: "Rules and sanctions, such as punishment for questioning, that make some choices costly." },
  { id: "influence", name: "Systems of influence", note: "Ordinary social pressures from earlier modules, such as conformity and commitment, turned up high." },
] as const;

const OPTIONS = ["Question a teaching openly", "Keep close outside friendships", "Spend money independently", "Take a break from the group", "Leave and still have a life to go to", "Trust your own doubts"];

const W = 600;
const H = 210;

export function BoundedChoice() {
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  // Each active dimension removes options from view; which ones disappear is illustrative.
  const visible = OPTIONS.length - [0, 2, 3, 5, 5][n];
  const narrow = 1 - n * 0.2;
  const top = 280 * narrow;
  const cx = W / 2;

  return (
    <Frame
      title="Bounded choice: choosing inside a narrowing frame"
      caption="A schematic, not data. Lalich describes four dimensions working together. Members still make real choices, but within a structure that makes some options feel impossible and leaving psychologically and socially costly. How much each dimension narrows the frame here is invented."
    >
      <div className="flex flex-wrap gap-2">
        {DIMS.map((d) => {
          const active = on.includes(d.id);
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={active}
              onClick={() => setOn(active ? on.filter((x) => x !== d.id) : [...on, d.id])}
              className={`rounded-full border px-3 py-1 text-sm ${active ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
            >
              {active ? "✓ " : "+ "}
              {d.name}
            </button>
          );
        })}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${n} of 4 dimensions switched on. ${visible} of ${OPTIONS.length} options still feel available.`}
      >
        <path
          d={`M ${cx - top} 10 L ${cx + top} 10 L ${cx + 30 + 40 * narrow} ${H - 10} L ${cx - 30 - 40 * narrow} ${H - 10} Z`}
          fill="none"
          stroke={n ? C.b : C.soft}
          strokeWidth="2"
          style={{ transition: "d 0.4s" }}
        />
        {OPTIONS.map((o, k) => {
          const shown = k < visible;
          return (
            <text
              key={o}
              x={cx}
              y={30 + k * 30}
              textAnchor="middle"
              fontSize="13"
              fill={shown ? "currentColor" : C.soft}
              opacity={shown ? 1 : 0.35}
              textDecoration={shown ? undefined : "line-through"}
              style={{ transition: "opacity 0.4s" }}
            >
              {o}
            </text>
          );
        })}
      </svg>
      <div className="mt-2 text-sm" aria-live="polite">
        {n === 0 ? (
          <p className="text-muted">Switch on the four dimensions, in any order, and watch which options still feel like real choices.</p>
        ) : (
          <ul className="space-y-1">
            {DIMS.filter((d) => on.includes(d.id)).map((d) => (
              <li key={d.id}>
                <strong>{d.name}.</strong> {d.note}
              </li>
            ))}
          </ul>
        )}
        {n === 4 && <p className="mt-2">Every option is still technically possible. What has changed is what feels thinkable, and what it would cost.</p>}
      </div>
    </Frame>
  );
}
