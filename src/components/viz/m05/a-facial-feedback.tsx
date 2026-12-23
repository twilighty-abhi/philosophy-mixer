"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;

function Estimates({ showRep }: { showRep: boolean }) {
  const H = 150;
  const L = 200;
  const R = 30;
  const min = -0.2;
  const max = 1.0;
  const x = (v: number) => L + ((v - min) / (max - min)) * (W - L - R);
  const ticks = [-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1.0];
  const label = showRep
    ? "Original 1988 study: teeth group rated cartoons 0.82 points funnier. 17-lab replication: 0.03 points, 95% interval from -0.11 to 0.16, which includes zero."
    : "Original 1988 study: teeth group rated cartoons 0.82 points funnier on a 10-point scale.";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={20} y2={H - 26} stroke={t === 0 ? C.soft : C.grid} strokeWidth={t === 0 ? 1.5 : 1} />
          <text x={x(t)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
            {t.toFixed(1)}
          </text>
        </g>
      ))}
      <text x={x(0) + 4} y={14} fontSize="11" fill={C.soft}>
        no difference
      </text>
      <text x={6} y={58} fontSize="13" fontWeight={600} fill="currentColor">
        Original (1988)
      </text>
      <text x={6} y={73} fontSize="11" fill={C.soft}>
        one lab
      </text>
      <circle cx={x(0.82)} cy={60} r="8" fill={C.b} />
      <text x={x(0.82)} y={44} textAnchor="middle" fontSize="12" fill="currentColor">
        0.82
      </text>
      <g opacity={showRep ? 1 : 0} style={{ transition: "opacity 600ms" }}>
        <text x={6} y={103} fontSize="13" fontWeight={600} fill="currentColor">
          Replication (2016)
        </text>
        <text x={6} y={118} fontSize="11" fill={C.soft}>
          17 labs pooled
        </text>
        <line x1={x(-0.11)} x2={x(0.16)} y1={105} y2={105} stroke={C.a} strokeWidth="3" />
        <line x1={x(-0.11)} x2={x(-0.11)} y1={99} y2={111} stroke={C.a} strokeWidth="2" />
        <line x1={x(0.16)} x2={x(0.16)} y1={99} y2={111} stroke={C.a} strokeWidth="2" />
        <rect x={x(0.03) - 7} y={98} width="14" height="14" fill={C.a} />
        <text x={x(0.16) + 8} y={109} fontSize="12" fill="currentColor">
          0.03 (interval -0.11 to 0.16)
        </text>
      </g>
    </svg>
  );
}

const SAMPLES = [
  { label: "Original, study 1 (1988)", n: 92, colour: C.b, note: "from a secondary source" },
  { label: "Registered replication (2016)", n: 1894, colour: C.a, note: "17 labs" },
  { label: "Many Smiles (2022)", n: 3878, colour: C.good, note: "19 countries" },
];

function Samples() {
  const per = 10; // people per dot
  const cols = 50;
  const r = 4.2;
  const gap = 11.6;
  const sized = SAMPLES.map((s) => ({ ...s, dots: Math.round(s.n / per) }));
  const heights = sized.map((s) => 18 + Math.ceil(s.dots / cols) * gap + 14);
  const blocks = sized.map((s, i) => ({ ...s, top: 8 + heights.slice(0, i).reduce((a, b) => a + b, 0) + 18 }));
  const H = 8 + heights.reduce((a, b) => a + b, 0);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label={`Participants analysed: ${SAMPLES.map((s) => `${s.label} ${s.n.toLocaleString()}`).join("; ")}. Each dot is 10 people.`}
    >
      {blocks.map((b) => (
        <g key={b.label}>
          <text x={6} y={b.top - 6} fontSize="12" fill="currentColor" fontWeight={600}>
            {b.label}: {b.n.toLocaleString()} people
          </text>
          <text x={W - 6} y={b.top - 6} fontSize="11" fill={C.soft} textAnchor="end">
            {b.note}
          </text>
          {Array.from({ length: b.dots }, (_, i) => (
            <circle key={i} cx={12 + (i % cols) * gap} cy={b.top + Math.floor(i / cols) * gap + 4} r={r} fill={b.colour} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function FacialFeedbackReplication() {
  const [view, setView] = useState<"effect" | "n">("effect");
  const [showRep, setShowRep] = useState(false);
  return (
    <Frame
      title="The pen-in-mouth effect: original against replication"
      caption={
        view === "effect"
          ? "Difference in funniness ratings of cartoons on a 10-point scale, pen held in the teeth minus pen held in the lips. Figures from Wagenmakers and colleagues (2016). The original study's interval is not shown because it was not available for this course."
          : "Number of participants analysed, each dot standing for 10 people. The original figure (study 1) comes from a secondary source."
      }
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "effect"} onClick={() => setView("effect")}>
          Effect size
        </Pill>
        <Pill active={view === "n"} onClick={() => setView("n")}>
          Sample size
        </Pill>
        {view === "effect" && (
          <button
            type="button"
            aria-pressed={showRep}
            onClick={() => setShowRep((v) => !v)}
            className="rounded-full border border-foreground px-3 py-1 text-sm"
          >
            {showRep ? "Hide the replication" : "Add the 17-lab replication"}
          </button>
        )}
      </div>
      <div className="mt-3">{view === "effect" ? <Estimates showRep={showRep} /> : <Samples />}</div>
    </Frame>
  );
}
