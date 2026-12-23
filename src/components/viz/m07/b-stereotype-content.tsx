"use client";

import { useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";

// Stereotype content model (Fiske, Cuddy, Glick and Xu 2002) as a toy: perceived status
// sets perceived competence, perceived competition lowers perceived warmth. Not fitted to data.
const W = 420;
const H = 380;
const PAD = { l: 56, r: 16, t: 16, b: 50 };

const QUAD = {
  pity: { name: "Pity", text: "Seen as warm but not competent. The model calls this a mixed stereotype and links it to pity." },
  envy: { name: "Envy", text: "Seen as competent but not warm. The model calls this a mixed stereotype and links it to envy." },
  both: { name: "High on both", text: "Seen as warm and competent. Not a mixed stereotype." },
  neither: { name: "Low on both", text: "Seen as neither warm nor competent. Not a mixed stereotype." },
};

const PRESETS = [
  { label: "High status, competing", status: 8.5, competition: 8.5 },
  { label: "Low status, not competing", status: 1.5, competition: 1.5 },
  { label: "High status, not competing", status: 8.5, competition: 1.5 },
  { label: "Low status, competing", status: 1.5, competition: 8.5 },
];

export function StereotypeContentMap() {
  const [status, setStatus] = useState(5);
  const [competition, setCompetition] = useState(5);
  const competence = status;
  const warmth = 10 - competition;
  const x = (v: number) => PAD.l + (v / 10) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / 10) * (H - PAD.t - PAD.b);
  const mid = Math.abs(competence - 5) < 0.01 || Math.abs(warmth - 5) < 0.01;
  const q = competence < 5 && warmth > 5 ? QUAD.pity : competence > 5 && warmth < 5 ? QUAD.envy : competence > 5 && warmth > 5 ? QUAD.both : QUAD.neither;

  return (
    <Frame
      title="Try it: where does a group land?"
      caption="A teaching model of the theory's two claims, not survey data: perceived status pushes perceived competence up, and perceived competition pushes perceived warmth down. In the real studies these links were strong but not perfect, and the placements came from people rating actual groups."
    >
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <Pill
            key={p.label}
            active={status === p.status && competition === p.competition}
            onClick={() => {
              setStatus(p.status);
              setCompetition(p.competition);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-2">
        <Slider label="How high is the group's status?" value={status} min={0} max={10} step={0.5} onChange={setStatus} />
        <Slider label="How much does it compete with others?" value={competition} min={0} max={10} step={0.5} onChange={setCompetition} />
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto mt-3 w-full max-w-md"
        role="img"
        aria-label={`Warmth by competence grid. A group with status ${status} and competition ${competition} out of 10 lands at competence ${competence} and warmth ${warmth}: ${mid ? "on a boundary" : q.name}.`}
      >
        <rect x={x(0)} y={y(10)} width={x(5) - x(0)} height={y(5) - y(10)} fill={C.a} opacity={0.12} />
        <rect x={x(5)} y={y(5)} width={x(10) - x(5)} height={y(0) - y(5)} fill={C.b} opacity={0.12} />
        <rect x={x(0)} y={y(10)} width={x(10) - x(0)} height={y(0) - y(10)} fill="none" stroke={C.grid} />
        <line x1={x(5)} x2={x(5)} y1={y(0)} y2={y(10)} stroke={C.soft} strokeDasharray="4 4" />
        <line x1={x(0)} x2={x(10)} y1={y(5)} y2={y(5)} stroke={C.soft} strokeDasharray="4 4" />
        <text x={x(2.5)} y={y(9.2)} textAnchor="middle" fontSize="14" fontWeight={600} fill={C.a}>
          Pity
        </text>
        <text x={x(7.5)} y={y(0.6)} textAnchor="middle" fontSize="14" fontWeight={600} fill={C.b}>
          Envy
        </text>
        <text x={x(7.5)} y={y(9.2)} textAnchor="middle" fontSize="12" fill={C.soft}>
          high on both
        </text>
        <text x={x(2.5)} y={y(0.6)} textAnchor="middle" fontSize="12" fill={C.soft}>
          low on both
        </text>
        <text x={(x(0) + x(10)) / 2} y={H - 14} textAnchor="middle" fontSize="12" fill={C.soft}>
          perceived competence →
        </text>
        <text x={16} y={(y(0) + y(10)) / 2} textAnchor="middle" fontSize="12" fill={C.soft} transform={`rotate(-90 16 ${(y(0) + y(10)) / 2})`}>
          perceived warmth →
        </text>
        <circle cx={x(competence)} cy={y(warmth)} r={10} fill="currentColor" opacity={0.85} />
        <text x={x(competence)} y={y(warmth) - 16} textAnchor="middle" fontSize="12" fill="currentColor">
          the group
        </text>
      </svg>
      <p className="mt-2 text-sm">
        <strong>{mid ? "On a boundary" : q.name}.</strong> {mid ? "Move a slider off the middle to see which corner the group falls in." : q.text}
      </p>
    </Frame>
  );
}
