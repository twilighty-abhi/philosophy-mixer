"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider, pct } from "../shared";

// Illustrative Bayesian model of the argument from ignorance: "no harm was found,
// so it is probably safe". How much the absence of evidence should raise belief in
// safety depends on how likely the search was to find harm if harm existed. The
// numbers are invented; this shows the idea, not data from any study.
// For simplicity the model assumes a search never wrongly reports harm when there is none.

export function IgnoranceBayes() {
  const [prior, setPrior] = useState(0.3); // chance it is harmful before looking
  const [thorough, setThorough] = useState(0.9); // chance the search finds harm if harmful

  const safeNoFind = 1 - prior;
  const harmNoFind = prior * (1 - thorough);
  const post = safeNoFind / (safeNoFind + harmNoFind);
  const before = 1 - prior;

  const W = 640;
  const H = 150;
  const x0 = 150;
  const x = (v: number) => x0 + v * (W - x0 - 60);

  const presets = [
    { label: "Thorough search", t: 0.95 },
    { label: "Quick glance", t: 0.3 },
    { label: "Nobody looked", t: 0 },
  ];

  return (
    <Frame
      title="When does “no evidence of harm” count?"
      caption="An illustrative model with invented numbers, not data. It shows the Bayesian idea: the same argument from ignorance is strong after a thorough search and nearly worthless when nobody has looked."
    >
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <Pill key={p.label} active={Math.abs(thorough - p.t) < 1e-9} onClick={() => setThorough(p.t)}>
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <Slider label="Chance it is harmful, before looking" value={prior} min={0.05} max={0.9} step={0.05} onChange={setPrior} format={(v) => pct(v)} />
        <Slider label="Chance the search would find harm if there were any" value={thorough} min={0} max={0.99} step={0.01} onChange={setThorough} format={(v) => pct(v)} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Before looking, chance it is safe: ${pct(before)}. After a search that found no harm: ${pct(post)}.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={14} y2={H - 28} stroke={C.grid} />
            <text x={x(g)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {pct(g)}
            </text>
          </g>
        ))}
        <text x={x0 - 10} y={46} textAnchor="end" fontSize="13" fill="currentColor">
          Before looking
        </text>
        <rect x={x0} y={30} width={x(before) - x0} height={24} rx={4} fill={C.b} />
        <text x={x(before) + 6} y={47} fontSize="12" fill={C.soft}>
          {pct(before)} safe
        </text>
        <text x={x0 - 10} y={96} textAnchor="end" fontSize="13" fill="currentColor">
          No harm found
        </text>
        <rect x={x0} y={80} width={x(post) - x0} height={24} rx={4} fill={C.a} />
        <text x={x(post) + 6} y={97} fontSize="12" fill={C.soft}>
          {pct(post)} safe
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        Finding nothing moved the chance it is safe from <strong>{pct(before)}</strong> to <strong>{pct(post)}</strong>
        {post - before < 0.02 ? ": almost no change. With a search this weak, absence of evidence tells you very little." : "."}
      </p>
    </Frame>
  );
}
