"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Trait = "extraversion" | "neuroticism";
type Setting = "clip" | "party" | "friend";

// Illustrative pass rates, chosen by hand to show the logic of Funder's realistic accuracy
// model. They are not measured values from any study.
const RELEVANCE: Record<Trait, Record<Setting, number>> = {
  extraversion: { clip: 0.7, party: 0.8, friend: 0.8 },
  neuroticism: { clip: 0.3, party: 0.35, friend: 0.6 },
};
const AVAILABILITY: Record<Setting, number> = { clip: 0.5, party: 0.8, friend: 0.9 };
const DETECTION = { attentive: 0.8, distracted: 0.4 };
const UTILISATION: Record<Trait, Record<Setting, number>> = {
  extraversion: { clip: 0.85, party: 0.85, friend: 0.85 },
  neuroticism: { clip: 0.5, party: 0.5, friend: 0.6 },
};

const SETTINGS: { key: Setting; label: string }[] = [
  { key: "clip", label: "30-second silent clip of a stranger" },
  { key: "party", label: "An evening talking with a stranger" },
  { key: "friend", label: "A close friend over years" },
];

const GATES = [
  { name: "Relevance", what: "Does the person do anything that reflects the trait?" },
  { name: "Availability", what: "Is that behaviour where the judge can see or hear it?" },
  { name: "Detection", what: "Does the judge notice it?" },
  { name: "Utilisation", what: "Does the judge read it correctly?" },
];

export function RamGates() {
  const [trait, setTrait] = useState<Trait>("extraversion");
  const [setting, setSetting] = useState<Setting>("party");
  const [attentive, setAttentive] = useState(true);

  const rates = [RELEVANCE[trait][setting], AVAILABILITY[setting], attentive ? DETECTION.attentive : DETECTION.distracted, UTILISATION[trait][setting]];
  const counts: number[] = [100];
  for (const p of rates) counts.push(Math.round(counts[counts.length - 1] * p));

  const W = 640;
  const H = 196;
  const barMax = W - 230;
  const rowH = 40;

  return (
    <Frame
      title="The four gates of an accurate judgement"
      caption="An illustrative model, not data: the pass rates are made up to show how the realistic accuracy model works. Start with 100 moments where the trait could show. Each gate lets only some through, and a failure at any gate is lost for good. Compare a visible trait (extraversion) with a hidden one (neuroticism)."
    >
      <div className="flex flex-wrap gap-2">
        {(["extraversion", "neuroticism"] as Trait[]).map((t) => (
          <Pill key={t} active={trait === t} onClick={() => setTrait(t)}>
            {t === "extraversion" ? "Extraversion (talkative, outgoing)" : "Neuroticism (anxious, moody)"}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {SETTINGS.map((s) => (
          <Pill key={s.key} active={setting === s.key} onClick={() => setSetting(s.key)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <label className="mt-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={attentive} onChange={(e) => setAttentive(e.target.checked)} />
        The judge is paying attention
      </label>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Of 100 trait-relevant moments, ${counts[1]} pass relevance, ${counts[2]} availability, ${counts[3]} detection and ${counts[4]} are used correctly, for ${trait} in the setting "${SETTINGS.find((s) => s.key === setting)!.label}".`}
      >
        <text x={0} y={16} fontSize="11" fill={C.soft}>
          Start
        </text>
        <rect x={150} y={4} width={barMax} height={18} rx={3} fill={C.grid} />
        <text x={150 + barMax + 8} y={18} fontSize="12" fill="currentColor">
          100
        </text>
        {GATES.map((g, i) => {
          const yy = 34 + i * rowH;
          const w = (counts[i + 1] / 100) * barMax;
          const last = i === GATES.length - 1;
          return (
            <g key={g.name}>
              <text x={0} y={yy + 14} fontSize="12" fontWeight="600" fill="currentColor">
                {i + 1}. {g.name}
              </text>
              <text x={0} y={yy + 28} fontSize="10" fill={C.soft}>
                {Math.round(rates[i] * 100)}% pass
              </text>
              <rect x={150} y={yy} width={barMax} height={18} rx={3} fill={C.grid} />
              <rect x={150} y={yy} width={w} height={18} rx={3} fill={last ? C.good : C.a} style={{ transition: "width 400ms ease" }} />
              <text x={150 + barMax + 8} y={yy + 14} fontSize="12" fill="currentColor" className="tabular-nums">
                {counts[i + 1]}
              </text>
              <text x={150} y={yy + 31} fontSize="10" fill={C.soft}>
                {g.what}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm">
        Moments read correctly: <strong className="tabular-nums">{counts[4]} of 100</strong>
      </p>
    </Frame>
  );
}
