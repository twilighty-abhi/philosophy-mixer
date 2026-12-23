"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

type Setting = { dopamine: number; hotspot: number; sensitised: number };

const PRESETS: Record<string, { label: string; s: Setting; note: string }> = {
  normal: {
    label: "Typical rat",
    s: { dopamine: 1, hotspot: 1, sensitised: 0 },
    note: "Wanting and liking rise and fall together, which is why they are easy to confuse.",
  },
  depleted: {
    label: "Dopamine depleted",
    s: { dopamine: 0.05, hotspot: 1, sensitised: 0 },
    note: "In work reported by Berridge and Robinson (1998), depleting up to 99% of dopamine in the nucleus accumbens and neostriatum left the rats' taste reactions, the measure of liking, intact, but they no longer sought rewards as before.",
  },
  amph: {
    label: "Amphetamine in the accumbens",
    s: { dopamine: 1.9, hotspot: 1, sensitised: 0 },
    note: "In Wyvell and Berridge (2000), amphetamine injected into the accumbens increased cue-triggered pursuit of sucrose (sugar) without increasing liking.",
  },
  sens: {
    label: "Sensitised (addiction theory)",
    s: { dopamine: 1, hotspot: 0.45, sensitised: 1 },
    note: "Incentive-sensitisation theory: repeated drug use sensitises wanting, so cues trigger intense craving even when the drug is no longer much enjoyed. This preset illustrates the theory, not a particular experiment.",
  },
};

function Meter({ label, sub, value, colour, y }: { label: string; sub: string; value: number; colour: string; y: number }) {
  const x0 = 170;
  const w = 430;
  const v = Math.max(0, Math.min(1, value / 2));
  return (
    <g>
      <text x={0} y={y + 14} fontSize="14" fill="currentColor" fontWeight={600}>
        {label}
      </text>
      <text x={0} y={y + 32} fontSize="11" fill={C.soft}>
        {sub}
      </text>
      <rect x={x0} y={y} width={w} height={34} rx="6" fill="none" stroke={C.grid} strokeWidth="1.5" />
      <rect x={x0} y={y} width={w * v} height={34} rx="6" fill={colour} style={{ transition: "width 400ms" }} />
      <line x1={x0 + w / 2} x2={x0 + w / 2} y1={y - 4} y2={y + 38} stroke={C.soft} strokeDasharray="3 3" />
    </g>
  );
}

export function WantingLiking() {
  const [s, setS] = useState<Setting>(PRESETS.normal.s);
  const [preset, setPreset] = useState<string>("normal");

  // Cartoon rules: wanting follows dopamine (and sensitisation multiplies cue-triggered wanting);
  // liking follows the small hedonic hotspots and does not depend on dopamine.
  const wanting = s.dopamine * (1 + 0.9 * s.sensitised);
  const liking = s.hotspot;

  function change(next: Setting) {
    setS(next);
    setPreset("custom");
  }

  const label = `Cartoon model. Wanting meter at ${Math.round((wanting / 2) * 100)}% of its range, liking meter at ${Math.round((liking / 2) * 100)}%. The dashed line marks a typical level.`;

  return (
    <Frame
      title="Try it: pull wanting and liking apart"
      caption="A cartoon of the incentive-salience idea, not a fitted model. 'Wanting' stands for the pull of a reward and its cues (rats working for it); 'liking' stands for the pleasure of the reward itself (rats' taste reactions). The dashed line marks a typical level."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([k, p]) => (
          <Pill
            key={k}
            active={preset === k}
            onClick={() => {
              setS(p.s);
              setPreset(k);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <svg viewBox="0 0 610 130" className="mt-4 w-full" role="img" aria-label={label}>
        <Meter label="Wanting" sub="pursuit, craving, cue pull" value={wanting} colour={C.b} y={6} />
        <Meter label="Liking" sub="pleasure of the taste" value={liking} colour={C.a} y={76} />
      </svg>
      <div className="mt-3 space-y-2">
        <Slider label="Mesolimbic dopamine" value={s.dopamine} min={0} max={2} step={0.05} onChange={(v) => change({ ...s, dopamine: v })} format={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Hedonic hotspots" value={s.hotspot} min={0} max={2} step={0.05} onChange={(v) => change({ ...s, hotspot: v })} format={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Sensitisation" value={s.sensitised} min={0} max={1} step={0.05} onChange={(v) => change({ ...s, sensitised: v })} format={(v) => `${Math.round(v * 100)}%`} />
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        {preset === "custom" ? "Your own setting. Notice that the dopamine slider moves only the wanting meter." : PRESETS[preset].note}
      </p>
    </Frame>
  );
}
