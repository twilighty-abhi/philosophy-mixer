"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// The two-dimension view of adult attachment: anxiety (fear of rejection or abandonment) and
// avoidance (discomfort with closeness). A descriptive map, not a questionnaire.
const VIGNETTES = [
  { label: "Comfortable relying on a partner, rarely worries", anxiety: 2, avoidance: 2 },
  { label: "Often fears a partner will leave, wants more closeness", anxiety: 8.5, avoidance: 2 },
  { label: "Prefers independence, uneasy when things get close", anxiety: 2, avoidance: 8.5 },
  { label: "Fears rejection and also pulls away from closeness", anxiety: 8, avoidance: 8 },
  { label: "Somewhere in the middle on both", anxiety: 5.5, avoidance: 4.5 },
];

function describe(anx: number, avo: number) {
  const hiA = anx > 5;
  const hiV = avo > 5;
  if (!hiA && !hiV) return { name: "Closest to the secure description", text: "Low on both dimensions: comfortable with closeness and not preoccupied with rejection." };
  if (hiA && !hiV) return { name: "Closest to the anxious description", text: "High fear of rejection or abandonment, with little discomfort about closeness." };
  if (!hiA && hiV) return { name: "Closest to the avoidant description", text: "Discomfort with closeness, with little worry about rejection." };
  return { name: "High on both", text: "Fear of rejection together with discomfort with closeness. The three-category scheme has no separate box for this corner." };
}

const S = 360;
const PAD = 46;

export function AttachmentDimensionsMap() {
  const [anx, setAnx] = useState(5.5);
  const [avo, setAvo] = useState(4.5);
  const x = (v: number) => PAD + (v / 10) * (S - PAD - 14);
  const y = (v: number) => S - PAD - (v / 10) * (S - PAD - 14);
  const d = describe(anx, avo);
  const nearEdge = Math.abs(anx - 5) < 1 || Math.abs(avo - 5) < 1;
  return (
    <Frame
      title="Try it: two dimensions instead of three boxes"
      caption="A descriptive map, not a test, and the quadrant lines are arbitrary: people spread continuously across this space rather than falling into boxes. Pick a hypothetical description, or set the sliders, and see where it sits."
    >
      <div className="flex flex-wrap gap-2">
        {VIGNETTES.map((v) => (
          <Pill
            key={v.label}
            active={anx === v.anxiety && avo === v.avoidance}
            onClick={() => {
              setAnx(v.anxiety);
              setAvo(v.avoidance);
            }}
          >
            {v.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-2">
        <Slider label="Attachment anxiety" value={anx} min={0} max={10} step={0.5} onChange={setAnx} />
        <Slider label="Attachment avoidance" value={avo} min={0} max={10} step={0.5} onChange={setAvo} />
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1fr_1fr]">
        <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-sm" role="img" aria-label={`Attachment map. Anxiety ${anx} and avoidance ${avo} out of 10: ${d.name.toLowerCase()}.`}>
          <defs>
            <linearGradient id="b-att-x" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor={C.a} stopOpacity={0} />
              <stop offset="100%" stopColor={C.a} stopOpacity={0.22} />
            </linearGradient>
            <linearGradient id="b-att-y" x1="0" x2="0" y1="1" y2="0">
              <stop offset="0%" stopColor={C.b} stopOpacity={0} />
              <stop offset="100%" stopColor={C.b} stopOpacity={0.22} />
            </linearGradient>
          </defs>
          <rect x={x(0)} y={y(10)} width={x(10) - x(0)} height={y(0) - y(10)} fill="url(#b-att-x)" />
          <rect x={x(0)} y={y(10)} width={x(10) - x(0)} height={y(0) - y(10)} fill="url(#b-att-y)" stroke={C.grid} />
          <line x1={x(5)} x2={x(5)} y1={y(0)} y2={y(10)} stroke={C.soft} strokeDasharray="3 5" />
          <line x1={x(0)} x2={x(10)} y1={y(5)} y2={y(5)} stroke={C.soft} strokeDasharray="3 5" />
          <text x={x(2.5)} y={y(0.6)} textAnchor="middle" fontSize="12" fill={C.soft}>
            secure
          </text>
          <text x={x(7.5)} y={y(0.6)} textAnchor="middle" fontSize="12" fill={C.soft}>
            anxious
          </text>
          <text x={x(2.5)} y={y(9.3)} textAnchor="middle" fontSize="12" fill={C.soft}>
            avoidant
          </text>
          <text x={x(7.5)} y={y(9.3)} textAnchor="middle" fontSize="12" fill={C.soft}>
            high on both
          </text>
          <text x={(x(0) + x(10)) / 2} y={S - 12} textAnchor="middle" fontSize="12" fill={C.soft}>
            attachment anxiety →
          </text>
          <text x={14} y={(y(0) + y(10)) / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 14 ${(y(0) + y(10)) / 2})`}>
            attachment avoidance →
          </text>
          <circle cx={x(anx)} cy={y(avo)} r={9} fill="currentColor" opacity={0.85} />
        </svg>
        <div className="text-sm">
          <p className="font-semibold">{d.name}</p>
          <p className="mt-1">{d.text}</p>
          {nearEdge && <p className="mt-2 text-muted">This point is near a dividing line. A box label would hide how close it is to its neighbours, which is the case for using dimensions.</p>}
        </div>
      </div>
    </Frame>
  );
}
