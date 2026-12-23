"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Change = "up" | "down" | "same" | "unknown";
type Region = "lpfc" | "mpfc" | "rvlpfc" | "amyg";

const REGIONS: Record<Region, { cx: number; cy: number; rx: number; ry: number; label: string; lx: number; ly: number }> = {
  lpfc: { cx: 112, cy: 92, rx: 34, ry: 26, label: "lateral prefrontal", lx: 60, ly: 52 },
  mpfc: { cx: 168, cy: 118, rx: 26, ry: 18, label: "medial prefrontal", lx: 200, ly: 96 },
  rvlpfc: { cx: 112, cy: 150, rx: 30, ry: 15, label: "right ventrolateral prefrontal", lx: 30, ly: 190 },
  amyg: { cx: 250, cy: 168, rx: 15, ry: 10, label: "amygdala", lx: 272, ly: 160 },
};

type Strat = {
  label: string;
  brain: Partial<Record<Region, Change>>;
  feeling: Change;
  expression: Change;
  body: Change;
  note: string;
};

const STRATS: Record<string, Strat> = {
  look: {
    label: "Just look",
    brain: {},
    feeling: "same",
    expression: "same",
    body: "same",
    note: "The baseline: you view an upsetting picture and respond naturally.",
  },
  reappraise: {
    label: "Reappraise",
    brain: { lpfc: "up", mpfc: "up", amyg: "down" },
    feeling: "down",
    expression: "unknown",
    body: "unknown",
    note: "Ochsner and colleagues (2002), 15 women: reappraising negative pictures reduced reported negative feeling, raised lateral and medial prefrontal activity and lowered amygdala activity. One small study; whether the brain pattern replicates was not confirmed for this course.",
  },
  label: {
    label: "Name the feeling",
    brain: { rvlpfc: "up", mpfc: "up", amyg: "down" },
    feeling: "unknown",
    expression: "unknown",
    body: "unknown",
    note: "Lieberman and colleagues (2007), 30 people: labelling emotional faces with words lowered amygdala responses and raised right ventrolateral prefrontal activity; medial prefrontal activity linked the two. Replication status mixed.",
  },
  suppress: {
    label: "Hide your expression",
    brain: {},
    feeling: "same",
    expression: "down",
    body: "up",
    note: "Suppression reduces what others can see. In many studies it leaves the feeling unchanged or raises bodily arousal. This lesson has no brain-imaging result for it.",
  },
};

const WORD: Record<Change, string> = { up: "rises", down: "falls", same: "no clear change", unknown: "not measured in this study" };

export function RegulationBrain() {
  const [k, setK] = useState("look");
  const s = STRATS[k];

  const fill = (r: Region) => {
    const c = s.brain[r];
    if (c === "up") return { fill: C.a, op: 0.75 };
    if (c === "down") return { fill: C.b, op: 0.25 };
    return { fill: C.soft, op: k === "look" && r === "amyg" ? 0.6 : 0.15 };
  };

  const brainText = Object.entries(s.brain)
    .map(([r, c]) => `${REGIONS[r as Region].label} activity ${WORD[c as Change]}`)
    .join(", ");
  const label = `Simplified brain sketch for "${s.label}". ${brainText || "No change in highlighted regions shown."} Reported feeling: ${WORD[s.feeling]}. Outward expression: ${WORD[s.expression]}. Bodily arousal: ${WORD[s.body]}.`;

  const row = (name: string, c: Change) => (
    <div className="flex items-center justify-between gap-3 border-b border-line py-1.5 text-sm last:border-0">
      <span>{name}</span>
      <span
        className="font-medium"
        style={{ color: c === "down" ? C.b : c === "up" ? C.a : C.soft }}
      >
        {c === "up" ? "▲ " : c === "down" ? "▼ " : ""}
        {WORD[c]}
      </span>
    </div>
  );

  return (
    <Frame
      title="Try it: what changes with each strategy?"
      caption="A simplified sketch, not a brain scan. Region positions are approximate, and 'the prefrontal cortex turns down the amygdala' is a simplification of a more complex, two-way pathway. Each pattern is reported from a single study described in this lesson."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(STRATS).map(([key, v]) => (
          <Pill key={key} active={k === key} onClick={() => setK(key)}>
            {v.label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[3fr_2fr]">
        <svg viewBox="0 0 400 250" className="w-full" role="img" aria-label={label}>
          <path
            d="M70,140 C58,80 120,34 205,34 C290,30 360,58 378,110 C392,152 366,190 326,196 C306,218 266,216 246,202 C196,208 104,204 70,140 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M300,198 C304,216 306,232 312,246" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x={52} y={24} fontSize="11" fill={C.soft}>
            front of the head
          </text>
          {(Object.keys(REGIONS) as Region[]).map((r) => {
            const g = REGIONS[r];
            const f = fill(r);
            const c = s.brain[r];
            return (
              <g key={r}>
                <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill={f.fill} opacity={f.op} style={{ transition: "opacity 500ms, fill 500ms" }} />
                <ellipse cx={g.cx} cy={g.cy} rx={g.rx} ry={g.ry} fill="none" stroke={C.soft} strokeDasharray="3 3" />
                <text x={g.lx} y={g.ly} fontSize="11" fill={c ? "currentColor" : C.soft} fontWeight={c ? 600 : 400}>
                  {c === "up" ? "▲ " : c === "down" ? "▼ " : ""}
                  {g.label}
                </text>
              </g>
            );
          })}
        </svg>
        <div>
          {row("Reported feeling", s.feeling)}
          {row("Outward expression", s.expression)}
          {row("Bodily arousal", s.body)}
        </div>
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        {s.note}
      </p>
    </Frame>
  );
}
