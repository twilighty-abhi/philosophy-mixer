"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real figures from Ruscio and colleagues (2010; online 2008), National Comorbidity Survey
// Replication subsample of 2,073 US adults: over a quarter reported obsessions or compulsions
// at some time; 2.3% met full lifetime criteria for OCD; 1.2% in the past year.
// Shown per 1,000 people. "Over a quarter" is drawn as 250 dots, the lowest value it allows.

type Layer = "some" | "life" | "year";

const LAYERS: Record<Layer, { label: string; n: number; text: string; colour: string }> = {
  some: { label: "Any obsessions or compulsions", n: 250, text: "Over a quarter reported obsessions or compulsions at some time (drawn here as 250 of 1,000, the minimum that phrase allows).", colour: C.a },
  life: { label: "Full OCD, lifetime", n: 23, text: "2.3% met full criteria for OCD at some point in life: about 23 in 1,000.", colour: C.b },
  year: { label: "Full OCD, past year", n: 12, text: "1.2% met full criteria in the past year: about 12 in 1,000.", colour: C.bad },
};

const COLS = 50;
const ROWS = 20;
const W = 640;
const S = W / COLS;
const H = ROWS * S;

export function OcdPrevalence() {
  const [layer, setLayer] = useState<Layer>("life");
  const n = LAYERS[layer].n;

  return (
    <Frame
      title="Intrusive thoughts are common; OCD is not"
      caption="Real figures from the US National Comorbidity Survey Replication (Ruscio and colleagues; 2,073 adults), shown per 1,000 people. Each dot is one person. The survey abstract says 'over a quarter', so 250 is a floor, not an exact count. Whether 1 to 3% is typical worldwide was not checked against other surveys."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(LAYERS) as Layer[]).map((k) => (
          <Pill key={k} active={layer === k} onClick={() => setLayer(k)}>
            {LAYERS[k].label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`1,000 dots; ${n} highlighted. ${LAYERS[layer].text}`}>
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const on = i < n;
          return (
            <circle
              key={i}
              cx={col * S + S / 2}
              cy={row * S + S / 2}
              r={S * 0.36}
              fill={on ? LAYERS[layer].colour : "none"}
              stroke={on ? LAYERS[layer].colour : C.grid}
              strokeWidth="1"
            />
          );
        })}
      </svg>
      <p className="mt-2 text-sm">{LAYERS[layer].text}</p>
    </Frame>
  );
}
