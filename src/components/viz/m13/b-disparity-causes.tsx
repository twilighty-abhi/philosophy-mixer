"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A diagram of two competing explanations for the same survey finding, and of what
// different study designs can and cannot separate. It is a reasoning aid, not data.
type Expl = "stress" | "family" | "both";
type Design = "survey" | "longitudinal" | "twin";

const W = 640;
const H = 290;
const NODES = {
  F: { x: 130, y: 60, label: ["Shared family and", "genetic background"] },
  O: { x: 130, y: 225, label: ["Sexual minority", "orientation"] },
  S: { x: 340, y: 225, label: ["Stigma and", "minority stress"] },
  M: { x: 530, y: 142, label: ["Mental health", "problems"] },
} as const;
type NodeKey = keyof typeof NODES;
const BOX = { w: 150, h: 46 };

const EDGES: { from: NodeKey; to: NodeKey; path: "stress" | "family" }[] = [
  { from: "O", to: "S", path: "stress" },
  { from: "S", to: "M", path: "stress" },
  { from: "F", to: "O", path: "family" },
  { from: "F", to: "M", path: "family" },
];

const DESIGN_TEXT: Record<Design, { label: string; text: string }> = {
  survey: {
    label: "Population survey",
    text: "Compares sexual minority and heterosexual people in general. Both explanations predict the gap such surveys find, so a survey alone cannot tell them apart. Meyer (2003) reviewed meta-analyses showing a higher prevalence of mental disorders among lesbian, gay and bisexual people than among heterosexuals.",
  },
  longitudinal: {
    label: "Follow people over time",
    text: "Measures the same people repeatedly, so it can show whether experiences of stress come before a worsening of symptoms, which a one-off survey cannot. On its own it does not remove the influence of shared family background. This option shows the logic of the design only; no result is given here.",
  },
  twin: {
    label: "Twin or sibling comparison",
    text: "Compares a sexual minority person with a heterosexual sibling or twin, who shares much of their family background (and, for identical twins, their genes). Any gap that remains cannot come from what they share. Ujma, Haltigan and Bailey (2026) pooled 17 twin and sibling studies and found most of the disparity was eliminated after controlling for family-genetic factors, up to about two-thirds in identical twins who differ in orientation. The authors argue shared familial causes matter most; minority stress researchers contest that reading. The result is recent and rests on a small number of studies.",
  },
};

function edgePoints(a: NodeKey, b: NodeKey) {
  const p = NODES[a];
  const q = NODES[b];
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  // shorten the line so it starts and ends at the box edges
  const tx = BOX.w / 2 / Math.max(Math.abs(dx), 1e-6);
  const ty = BOX.h / 2 / Math.max(Math.abs(dy), 1e-6);
  const t = Math.min(tx, ty) + 0.03;
  return { x1: p.x + dx * t, y1: p.y + dy * t, x2: q.x - dx * t, y2: q.y - dy * t };
}

export function DisparityCausesDiagram() {
  const [expl, setExpl] = useState<Expl>("both");
  const [design, setDesign] = useState<Design>("survey");
  const active = (path: "stress" | "family") => expl === "both" || expl === path;
  const familyHeld = design === "twin";

  const explLabel = expl === "stress" ? "the minority stress path" : expl === "family" ? "the shared family causes path" : "both paths";

  return (
    <Frame
      title="One gap, two explanations: what can each study design separate?"
      caption="A diagram of competing explanations, not data. Arrows show proposed causes. Neither path is shown as the right one: how much each contributes is an open, live dispute."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Highlight:</span>
        <Pill active={expl === "stress"} onClick={() => setExpl("stress")}>
          Minority stress
        </Pill>
        <Pill active={expl === "family"} onClick={() => setExpl("family")}>
          Shared family causes
        </Pill>
        <Pill active={expl === "both"} onClick={() => setExpl("both")}>
          Both
        </Pill>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Study design:</span>
        {(Object.keys(DESIGN_TEXT) as Design[]).map((k) => (
          <Pill key={k} active={design === k} onClick={() => setDesign(k)}>
            {DESIGN_TEXT[k].label}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Causal diagram with ${explLabel} highlighted. Minority stress path: orientation leads to stigma and minority stress, which leads to mental health problems. Shared family causes path: family and genetic background affects both orientation and mental health. Study design selected: ${DESIGN_TEXT[design].label}${familyHeld ? ", which holds shared family background constant" : ""}.`}
      >
        <defs>
          <marker id="m13b-arrow-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.a} />
          </marker>
          <marker id="m13b-arrow-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.b} />
          </marker>
          <marker id="m13b-arrow-off" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {EDGES.map((e) => {
          const on = active(e.path);
          const held = e.path === "family" && familyHeld;
          const colour = !on ? C.grid : e.path === "stress" ? C.a : C.b;
          const marker = !on ? "m13b-arrow-off" : e.path === "stress" ? "m13b-arrow-a" : "m13b-arrow-b";
          const pt = edgePoints(e.from, e.to);
          return (
            <line
              key={`${e.from}-${e.to}`}
              {...pt}
              stroke={colour}
              strokeWidth={on ? 3 : 1.5}
              strokeDasharray={held ? "6 5" : undefined}
              markerEnd={`url(#${marker})`}
            />
          );
        })}
        {(Object.keys(NODES) as NodeKey[]).map((k) => {
          const n = NODES[k];
          const dim = k === "F" && familyHeld;
          return (
            <g key={k} opacity={dim ? 0.55 : 1}>
              <rect x={n.x - BOX.w / 2} y={n.y - BOX.h / 2} width={BOX.w} height={BOX.h} rx={8} fill="none" stroke="currentColor" strokeWidth={1.2} />
              {n.label.map((line, i) => (
                <text key={i} x={n.x} y={n.y - 4 + i * 15} textAnchor="middle" fontSize="12" fill="currentColor">
                  {line}
                </text>
              ))}
            </g>
          );
        })}
        {familyHeld && (
          <text x={NODES.F.x + BOX.w / 2 + 8} y={NODES.F.y + 4} fontSize="11" fill={C.soft}>
            held constant: shared by both siblings
          </text>
        )}
        <text x={235} y={250} textAnchor="middle" fontSize="10" fill={C.soft}>
          society&apos;s response
        </text>
      </svg>
      <p className="mt-2 text-sm">{DESIGN_TEXT[design].text}</p>
    </Frame>
  );
}
