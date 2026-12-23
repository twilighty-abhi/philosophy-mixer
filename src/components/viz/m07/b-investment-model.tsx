"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Rusbult's investment model as a toy calculator. Commitment rises with satisfaction and
// investment size and falls with quality of alternatives. The equal weights are an
// assumption for teaching, not estimates from any study.
const PRESETS = [
  { label: "Happy and settled", sat: 8, alt: 2, inv: 7 },
  { label: "Happy but tempted", sat: 8, alt: 9, inv: 2 },
  { label: "Unhappy but stuck", sat: 2, alt: 1, inv: 9 },
  { label: "Unhappy, with options", sat: 2, alt: 8, inv: 2 },
];

const W = 640;
const H = 250;

export function CommitmentInvestmentModel() {
  const [sat, setSat] = useState(6);
  const [alt, setAlt] = useState(5);
  const [inv, setInv] = useState(5);
  const commitment = (sat + inv + (10 - alt)) / 3;
  const r = (v: number) => 14 + v * 3.6;
  const inputs = [
    { name: "Satisfaction", v: sat, sign: "+", colour: C.good, y: 50 },
    { name: "Quality of alternatives", v: alt, sign: "−", colour: C.bad, y: 125 },
    { name: "Investment size", v: inv, sign: "+", colour: C.a, y: 200 },
  ];
  const barX = 470;
  const barW = 54;
  const barTop = 30;
  const barH = 190;
  const fillH = (commitment / 10) * barH;
  const verdict = commitment >= 6.5 ? "high" : commitment >= 4 ? "middling" : "low";
  return (
    <Frame
      title="Try it: the investment model"
      caption="A teaching model, not fitted to data. The model says commitment rises with satisfaction and investment and falls with the quality of alternatives; here the three are simply weighted equally, which is an assumption. Real studies measure each with questionnaires and estimate how much each matters."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={sat === p.sat && alt === p.alt && inv === p.inv}
            onClick={() => {
              setSat(p.sat);
              setAlt(p.alt);
              setInv(p.inv);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-2">
        <Slider label="Satisfaction" value={sat} min={0} max={10} step={0.5} onChange={setSat} />
        <Slider label="Quality of alternatives" value={alt} min={0} max={10} step={0.5} onChange={setAlt} />
        <Slider label="Investment size" value={inv} min={0} max={10} step={0.5} onChange={setInv} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Satisfaction ${sat}, quality of alternatives ${alt}, investment size ${inv}, out of 10. The model's commitment score is ${commitment.toFixed(1)} out of 10, which is ${verdict}.`}
      >
        {inputs.map((d) => (
          <g key={d.name}>
            <circle cx={80} cy={d.y} r={r(d.v) * 0.55} fill={d.colour} opacity={0.25} stroke={d.colour} strokeWidth={2} />
            <text x={80} y={d.y + 4} textAnchor="middle" fontSize="13" fontWeight={600} fill="currentColor">
              {d.v}
            </text>
            <text x={140} y={d.y - 4} fontSize="13" fill="currentColor">
              {d.name}
            </text>
            <text x={140} y={d.y + 13} fontSize="11" fill={C.soft}>
              {d.sign === "+" ? "raises commitment" : "lowers commitment"}
            </text>
            <line x1={362} y1={d.y} x2={barX - 10} y2={barTop + barH / 2} stroke={d.colour} strokeWidth={1 + d.v / 3} opacity={0.6} />
            <text x={348} y={d.y + 6} textAnchor="end" fontSize="16" fontWeight={700} fill={d.colour}>
              {d.sign}
            </text>
          </g>
        ))}
        <rect x={barX} y={barTop} width={barW} height={barH} rx={6} fill="none" stroke={C.soft} />
        <rect x={barX} y={barTop + barH - fillH} width={barW} height={fillH} rx={6} fill={C.a} opacity={0.8} />
        <text x={barX + barW / 2} y={barTop - 10} textAnchor="middle" fontSize="12" fill={C.soft}>
          commitment
        </text>
        <text x={barX + barW + 12} y={barTop + barH - fillH + 5} fontSize="16" fontWeight={700} fill="currentColor">
          {commitment.toFixed(1)}
        </text>
      </svg>
      <p className="mt-1 text-sm">
        The model predicts <strong>{verdict}</strong> commitment.{" "}
        {sat <= 3 && commitment >= 5 && "Notice that commitment can be fairly high even when satisfaction is low, because of what would be lost and what is on offer elsewhere. "}
        {sat >= 7 && commitment < 6 && "Notice that a satisfied person can still be weakly committed when alternatives look good and little has been invested. "}
        <span className="text-muted">What does the model leave out? Write down one thing before moving on.</span>
      </p>
    </Frame>
  );
}
