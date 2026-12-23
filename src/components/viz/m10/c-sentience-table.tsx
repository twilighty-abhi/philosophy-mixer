"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Level = "strong" | "realistic" | "none";
type Group = { key: string; name: string; cambridge: string; newYork: string; ny: Level; evidence: string };

// Every cell comes from the module's research brief on animal sentience.
const GROUPS: Group[] = [
  {
    key: "mammals",
    name: "Mammals",
    cambridge: "Named: all mammals",
    newYork: "Strong scientific support",
    ny: "strong",
    evidence: "No specific study is given in this lesson. Both declarations treat mammals as the clearest case.",
  },
  {
    key: "birds",
    name: "Birds",
    cambridge: "Named: all birds",
    newYork: "Strong scientific support",
    ny: "strong",
    evidence: "No specific study is given in this lesson. Both declarations name birds alongside mammals.",
  },
  {
    key: "vert",
    name: "Fish, reptiles, amphibians",
    cambridge: "A footnote says all vertebrates",
    newYork: "Realistic possibility",
    ny: "realistic",
    evidence: "The cleaner wrasse mirror result from the last lesson is about self-recognition, not feeling, so it does not settle this.",
  },
  {
    key: "ceph",
    name: "Octopuses and other cephalopods",
    cambridge: "Named: octopuses",
    newYork: "Realistic possibility (named)",
    ny: "realistic",
    evidence: "The UK Animal Welfare (Sentience) Act 2022 recognises all cephalopod molluscs as sentient. Wound guarding and trade-offs are reported, but were not checked against specific studies.",
  },
  {
    key: "decapod",
    name: "Crabs, lobsters and other decapods",
    cambridge: "Covered only by a footnote on many invertebrates",
    newYork: "Realistic possibility (named)",
    ny: "realistic",
    evidence: "The UK Act 2022 recognises decapod crustaceans as sentient. Wound guarding and trade-offs in crabs are reported, but were not checked against specific studies.",
  },
  {
    key: "insects",
    name: "Insects",
    cambridge: "Covered only by a footnote on many invertebrates",
    newYork: "Realistic possibility (named)",
    ny: "realistic",
    evidence: "Bateson and colleagues (2011): honeybees that had been shaken judged ambiguous stimuli more pessimistically. Some scientists argue insects lack the brain structures consciousness needs.",
  },
  {
    key: "plants",
    name: "Plants",
    cambridge: "Not among the groups named",
    newYork: "Not among the groups named",
    ny: "none",
    evidence: "Generally not considered candidates for sentience.",
  },
];

type Threshold = "certain" | "strong" | "realistic";
const THRESH: Record<Threshold, { label: string; note: string }> = {
  certain: {
    label: "Certainty",
    note: "No group qualifies. Certainty about another being's experience is not available, even for other humans: this is the problem of other minds again. A certainty rule protects nobody.",
  },
  strong: {
    label: "Strong scientific support",
    note: "Mammals and birds qualify. Everything the New York Declaration calls a realistic possibility is left out, even where a law already recognises it.",
  },
  realistic: {
    label: "Realistic possibility",
    note: "The New York Declaration's threshold and the spirit of Birch's precautionary approach: all vertebrates and many invertebrates enter decisions, with protection proportionate to the evidence.",
  },
};

function included(g: Group, t: Threshold) {
  if (t === "certain") return false;
  if (t === "strong") return g.ny === "strong";
  return g.ny !== "none";
}

const W = 560;
const H = 70;

export function SentienceEvidenceTable() {
  const [t, setT] = useState<Threshold>("realistic");
  const [open, setOpen] = useState<string>("ceph");
  const inc = GROUPS.filter((g) => included(g, t));
  const cell = (W - 8) / GROUPS.length;

  return (
    <Frame
      title="Explore: who might feel, according to the declarations"
      caption="A summary of statements and findings described in the research brief. Declarations record expert views; they are not experiments. Choosing a threshold is an ethical decision, which is why it is yours to set here."
    >
      <p className="text-sm text-muted">What level of evidence should be enough to take an animal&rsquo;s possible feelings into account?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(THRESH) as Threshold[]).map((k) => (
          <Pill key={k} active={t === k} onClick={() => setT(k)}>
            {THRESH[k].label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Threshold: ${THRESH[t].label}. Groups taken into account: ${inc.length ? inc.map((g) => g.name).join(", ") : "none"}.`}
      >
        {GROUPS.map((g, i) => {
          const on = included(g, t);
          const x = 4 + i * cell;
          return (
            <g key={g.key}>
              <rect x={x + 2} y={6} width={cell - 4} height={34} rx={6} fill={on ? C.good : "none"} fillOpacity={on ? 0.85 : 0} stroke={on ? C.good : C.soft} strokeWidth="1.5" strokeDasharray={on ? undefined : "4 3"} />
              <text x={x + cell / 2} y={28} textAnchor="middle" fontSize="11" fill={on ? "#fff" : "currentColor"}>
                {on ? "counted" : "left out"}
              </text>
              <text x={x + cell / 2} y={58} textAnchor="middle" fontSize="10" fill={C.soft}>
                {g.name.split(" ")[0].replace(",", "")}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {THRESH[t].note}
      </p>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
              <th className="py-2 pr-2">Group</th>
              <th className="py-2 pr-2">Cambridge 2012</th>
              <th className="py-2 pr-2">New York 2024</th>
              <th className="py-2">Evidence and policy</th>
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((g) => (
              <tr key={g.key} className="border-b border-line align-top">
                <td className="py-2 pr-2 font-medium">{g.name}</td>
                <td className="py-2 pr-2">{g.cambridge}</td>
                <td className="py-2 pr-2">{g.newYork}</td>
                <td className="py-2">
                  {open === g.key ? (
                    g.evidence
                  ) : (
                    <button type="button" className="text-accent underline underline-offset-2" onClick={() => setOpen(g.key)}>
                      Show
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}
