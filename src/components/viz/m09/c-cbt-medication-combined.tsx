"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Head-to-head findings for depression from Cuijpers and colleagues (2023), 409 trials, 52,702 patients,
// as given in the w6-l2 brief. Only figures the brief reports are shown; where it gives a direction without
// a number, no number is drawn.
type Node = "cbt" | "med" | "both" | "ctrl" | "other";

const NODES: Record<Node, { label: string[]; x: number; y: number }> = {
  cbt: { label: ["CBT"], x: 320, y: 70 },
  med: { label: ["Medication"], x: 130, y: 250 },
  both: { label: ["CBT plus", "medication"], x: 510, y: 250 },
  ctrl: { label: ["Usual care or", "waiting list"], x: 90, y: 70 },
  other: { label: ["Other", "psychotherapies"], x: 550, y: 70 },
};

type Edge = { id: string; a: Node; b: Node; short: string; verdict: string; detail: string; tone: "win" | "tie" };

const EDGES: Edge[] = [
  {
    id: "ctrl",
    a: "cbt",
    b: "ctrl",
    short: "g 0.79",
    verdict: "CBT clearly better",
    detail: "Against control conditions such as usual care and waiting lists: g = 0.79 (95% interval 0.70 to 0.89). A large average difference, but the comparison is with little or no treatment.",
    tone: "win",
  },
  {
    id: "other",
    a: "cbt",
    b: "other",
    short: "g 0.06",
    verdict: "Barely different",
    detail: "Against other psychotherapies: g = 0.06 (interval 0 to 0.12), not significant in most of the authors' sensitivity checks. This is the result the dodo bird camp points to.",
    tone: "tie",
  },
  {
    id: "med-short",
    a: "cbt",
    b: "med",
    short: "no short-term gap",
    verdict: "Short term: no difference. At 6 to 12 months: CBT ahead",
    detail: "Against antidepressant medication: no difference in the short term. At 6 to 12 months CBT did better, g = 0.34, but only a few trials measured this.",
    tone: "tie",
  },
  {
    id: "both-med",
    a: "both",
    b: "med",
    short: "combined better",
    verdict: "Combined better than medication alone",
    detail: "Adding CBT to medication did better than medication alone. The brief gives the direction but no effect size, so none is shown.",
    tone: "win",
  },
  {
    id: "both-cbt",
    a: "both",
    b: "cbt",
    short: "not better",
    verdict: "Combined not better than CBT alone",
    detail: "Adding medication to CBT did not do better than CBT alone in this meta-analysis.",
    tone: "tie",
  },
];

const W = 640;
const H = 320;

export function CbtMedicationCombined() {
  const [sel, setSel] = useState("ctrl");
  const e = EDGES.find((d) => d.id === sel) ?? EDGES[0];

  return (
    <Frame
      title="Therapy, medication or both? Depression trials pooled by Cuijpers and colleagues (2023)"
      caption="Real findings from one large meta-analysis of 409 trials and 52,702 patients with depression. Click a link to read the comparison. These are group averages from trials; they say nothing about what any individual should choose, which is a matter for that person and a clinician."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Comparison selected: ${e.verdict}. ${e.detail}`}>
        {EDGES.map((d) => {
          const A = NODES[d.a];
          const B = NODES[d.b];
          const on = d.id === sel;
          const mx = (A.x + B.x) / 2;
          const my = (A.y + B.y) / 2;
          return (
            <g key={d.id} className="cursor-pointer" onClick={() => setSel(d.id)}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="transparent" strokeWidth="18" />
              <line
                x1={A.x}
                y1={A.y}
                x2={B.x}
                y2={B.y}
                stroke={on ? (d.tone === "win" ? C.good : C.b) : C.soft}
                strokeWidth={on ? 4 : 2}
                strokeDasharray={d.tone === "tie" ? "6 5" : undefined}
              />
              <rect x={mx - (d.short.length * 6.5 + 16) / 2} y={my - 11} width={d.short.length * 6.5 + 16} height={22} rx="11" fill="var(--card)" stroke={on ? "currentColor" : C.grid} />
              <text x={mx} y={my + 4} textAnchor="middle" fontSize="11" fill="currentColor" fontWeight={on ? 700 : 400}>
                {d.short}
              </text>
            </g>
          );
        })}
        {(Object.keys(NODES) as Node[]).map((k) => {
          const n = NODES[k];
          return (
            <g key={k}>
              <rect x={n.x - 62} y={n.y - 26} width={124} height={52} rx="10" fill={k === "cbt" ? C.a : k === "med" ? C.b : k === "both" ? C.good : C.soft} fillOpacity="0.2" stroke={C.soft} />
              {n.label.map((l, i) => (
                <text key={i} x={n.x} y={n.y + 4 + (i - (n.label.length - 1) / 2) * 15} textAnchor="middle" fontSize="13" fill="currentColor">
                  {l}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {EDGES.map((d) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={d.id === sel}
            onClick={() => setSel(d.id)}
            className={`rounded-full border px-3 py-1 text-xs ${d.id === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {d.verdict}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        <strong>{e.verdict}.</strong> {e.detail}
      </p>
      <p className="mt-1 text-xs text-muted">Solid line: one side did better. Dashed line: little or no difference.</p>
    </Frame>
  );
}
