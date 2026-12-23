"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Illustrative model of Rusbult's investment model, not fitted to data. The research names the three
// ingredients and the direction of each (Rusbult and Martz 1995); the equal-ish weights here are invented.
const WEIGHTS = { sat: 0.34, alt: 0.33, inv: 0.33 };

const PRESETS: Record<string, { label: string; sat: number; alt: number; inv: number }> = {
  happy: { label: "Happy, free to go", sat: 8, alt: 7, inv: 4 },
  dependent: { label: "Unhappy, few alternatives, heavily invested", sat: 2, alt: 2, inv: 9 },
  leaving: { label: "Unhappy, alternatives open up", sat: 2, alt: 8, inv: 4 },
};

const W = 600;
const H = 120;

export function InvestmentModel() {
  const [sat, setSat] = useState(PRESETS.dependent.sat);
  const [alt, setAlt] = useState(PRESETS.dependent.alt);
  const [inv, setInv] = useState(PRESETS.dependent.inv);
  const [preset, setPreset] = useState("dependent");

  const parts = [
    { label: "from satisfaction", v: WEIGHTS.sat * sat, col: C.a },
    { label: "from poor alternatives", v: WEIGHTS.alt * (10 - alt), col: C.b },
    { label: "from investments", v: WEIGHTS.inv * inv, col: C.good },
  ];
  const commit = parts.reduce((a, p) => a + p.v, 0);
  const starts = parts.map((_, k) => parts.slice(0, k).reduce((a, p) => a + p.v, 0));
  const x = (v: number) => 20 + (v / 10) * (W - 40);
  const zone = sat <= 4 && commit >= 5;

  function set(k: "sat" | "alt" | "inv", v: number) {
    if (k === "sat") setSat(v);
    if (k === "alt") setAlt(v);
    if (k === "inv") setInv(v);
    setPreset("custom");
  }

  return (
    <Frame
      title="The investment model: what holds commitment in place"
      caption="An illustrative model, not real data. The weights are invented for teaching. What comes from the research is the three ingredients and their direction: more satisfaction, poorer alternatives and bigger investments all go with greater commitment."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setSat(p.sat);
              setAlt(p.alt);
              setInv(p.inv);
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <Slider label="Satisfaction" value={sat} min={0} max={10} step={1} onChange={(v) => set("sat", v)} format={(v) => `${v}/10`} />
        <Slider label="Quality of alternatives" value={alt} min={0} max={10} step={1} onChange={(v) => set("alt", v)} format={(v) => `${v}/10`} />
        <Slider label="Size of investments" value={inv} min={0} max={10} step={1} onChange={(v) => set("inv", v)} format={(v) => `${v}/10`} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Modelled commitment ${commit.toFixed(1)} out of 10, with satisfaction ${sat}, alternatives ${alt} and investments ${inv}.`}
      >
        <text x="20" y="14" fontSize="12" fill={C.soft}>
          Modelled commitment
        </text>
        <rect x="20" y="24" width={W - 40} height="34" fill={C.grid} rx="3" />
        {parts.map((p, k) => (
          <rect key={p.label} x={x(starts[k])} y="24" width={Math.max(0, x(starts[k] + p.v) - x(starts[k]))} height="34" fill={p.col} />
        ))}
        <text x={Math.min(x(commit) + 6, W - 56)} y="46" fontSize="13" fill="currentColor">
          {commit.toFixed(1)} / 10
        </text>
        {parts.map((p, k) => (
          <g key={p.label}>
            <rect x={20 + k * 190} y="80" width="12" height="12" fill={p.col} rx="2" />
            <text x={38 + k * 190} y="90" fontSize="12" fill={C.soft}>
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {zone
          ? "Low satisfaction, yet high commitment. Rusbult and Martz called this kind of pattern nonvoluntary dependence: what holds the person in place is not liking the relationship but what they would lose, and how little they could go to."
          : sat >= 6 && commit >= 5
            ? "Commitment here rests largely on satisfaction. This is the ordinary case: the person stays because they want to."
            : "Commitment is lower. Notice how much of the change can come from alternatives and investments, not only from how the person feels."}
      </p>
    </Frame>
  );
}
