"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The biopsychosocial model as a three-circle diagram. A framework, not data:
// each region is filled with an example taken from the lesson's studies.
type Region = "bio" | "psy" | "soc" | "psy-bio" | "soc-bio" | "soc-psy" | "all";

const REGIONS: Record<Region, { label: string; text: string }> = {
  bio: {
    label: "Biological",
    text: "The body's side: a virus entering the nose, immune cells, inflammatory markers in the blood, the heart. In the common-cold study, everyone was given a measured dose of a respiratory virus.",
  },
  psy: {
    label: "Psychological",
    text: "The mind's side: how stressed you feel, what you expect, how lonely you are. Loneliness is psychological by definition: it is the felt gap between the relationships you want and the ones you have.",
  },
  soc: {
    label: "Social",
    text: "Your situation among other people: how many social ties you have, whether you live alone, how demanding and uncontrollable your job is.",
  },
  "psy-bio": {
    label: "Psychological + biological",
    text: "Stress and immunity. A meta-analysis of more than 300 studies found the immune changes depend on how long the stress lasts: stressors lasting minutes were linked to a rise in some natural-immunity measures, while chronic stressors were linked to suppression of both cellular and humoral immunity.",
  },
  "soc-bio": {
    label: "Social + biological",
    text: "Isolation and inflammation. A 2026 scoping review linked social isolation with the inflammatory markers CRP and fibrinogen. This is early-stage evidence.",
  },
  "soc-psy": {
    label: "Social + psychological",
    text: "Isolation versus loneliness. Isolation is the objective lack of ties (social); loneliness is how that feels (psychological). You can be isolated without feeling lonely, and lonely in a crowd.",
  },
  all: {
    label: "All three",
    text: "Job strain and heart disease. A situation at work (social) is experienced as strain (psychological) and is associated with coronary heart disease (biological). The model says to look at all three at once.",
  },
};

const ORDER: Region[] = ["bio", "psy", "soc", "psy-bio", "soc-bio", "soc-psy", "all"];

const W = 640;
const H = 330;
const R = 105;
const CENTRES = {
  bio: { x: 320, y: 110 },
  psy: { x: 255, y: 220 },
  soc: { x: 385, y: 220 },
};
// approximate label positions for each region
const LABEL_POS: Record<Region, { x: number; y: number }> = {
  bio: { x: 320, y: 55 },
  psy: { x: 200, y: 260 },
  soc: { x: 440, y: 260 },
  "psy-bio": { x: 250, y: 145 },
  "soc-bio": { x: 390, y: 145 },
  "soc-psy": { x: 320, y: 268 },
  all: { x: 320, y: 185 },
};

function includes(region: Region, circle: "bio" | "psy" | "soc") {
  if (region === "all") return true;
  return region.split("-").includes(circle);
}

export function BiopsychosocialDiagram() {
  const [sel, setSel] = useState<Region>("all");
  const colour = { bio: C.a, psy: C.b, soc: C.good };
  return (
    <Frame
      title="The biopsychosocial model: pick a region"
      caption="A framework diagram, not data. The model says biology, psychology and social circumstances must all be considered in health. Critics point out that it does not, on its own, tell a clinician what to measure or do."
    >
      <div className="flex flex-wrap gap-2">
        {ORDER.map((k) => (
          <Pill key={k} active={sel === k} onClick={() => setSel(k)}>
            {REGIONS[k].label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`Three overlapping circles for biological, psychological and social factors. Selected: ${REGIONS[sel].label}. ${REGIONS[sel].text}`}>
        {(Object.keys(CENTRES) as ("bio" | "psy" | "soc")[]).map((k) => {
          const on = includes(sel, k);
          return (
            <circle
              key={k}
              cx={CENTRES[k].x}
              cy={CENTRES[k].y}
              r={R}
              fill={colour[k]}
              fillOpacity={on ? 0.28 : 0.06}
              stroke={colour[k]}
              strokeWidth={on ? 3 : 1.5}
            />
          );
        })}
        <text x={CENTRES.bio.x} y={22} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
          Biological
        </text>
        <text x={120} y={318} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
          Psychological
        </text>
        <text x={520} y={318} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
          Social
        </text>
        {ORDER.map((k) => (
          <circle key={k} cx={LABEL_POS[k].x} cy={LABEL_POS[k].y} r={sel === k ? 8 : 4} fill={sel === k ? "currentColor" : C.soft} />
        ))}
      </svg>
      <div className="mt-2 rounded-lg border border-line p-3 text-sm">
        <p className="font-semibold">{REGIONS[sel].label}</p>
        <p className="mt-1">{REGIONS[sel].text}</p>
      </div>
    </Frame>
  );
}
