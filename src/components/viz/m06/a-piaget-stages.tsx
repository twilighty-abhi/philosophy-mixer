"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Verdict = "holds" | "revised" | "disputed";

const VERDICT: Record<Verdict, { label: string; colour: string }> = {
  holds: { label: "Broadly holds", colour: C.good },
  revised: { label: "Revised", colour: C.b },
  disputed: { label: "Disputed", colour: C.bad },
};

const STAGES: {
  name: string;
  ages: string;
  piaget: string;
  later: { claim: string; verdict: Verdict; note: string }[];
}[] = [
  {
    name: "Sensorimotor",
    ages: "birth to about 2",
    piaget: "Babies learn through their senses and actions. Knowing that hidden objects still exist (object permanence) builds slowly over the first year. His evidence included the A-not-B error at roughly 8 to 12 months.",
    later: [
      {
        claim: "Babies make the A-not-B search error.",
        verdict: "holds",
        note: "The behaviour is real. What it means is argued: some researchers think it reflects reaching, memory and context rather than a missing concept of objects.",
      },
      {
        claim: "Babies of 3.5 to 5 months already know hidden objects exist (from violation-of-expectation studies).",
        verdict: "disputed",
        note: "Babies looked longer at impossible events. A re-run of the rotating-screen design (Bogartz and colleagues, 2000, 36 then 52 babies) found looking followed familiarity and novelty, not possibility.",
      },
    ],
  },
  {
    name: "Preoperational",
    ages: "about 2 to 7",
    piaget: "Children use symbols and language, but their thinking is tied to how things look and to their own point of view. They fail conservation: pour water into a taller glass and they say there is more.",
    later: [
      {
        claim: "Young children often fail Piaget's conservation and perspective tasks as he set them.",
        verdict: "holds",
        note: "This is Piaget's own observation. The argument is about what the failures mean.",
      },
      {
        claim: "Their failures show a lack of logic.",
        verdict: "revised",
        note: "Margaret Donaldson (1978) argued that confusing wording and social cues explain part of the failure, using redesigned tasks. No source quantifying this was found, so treat it as an argument, not a measured result. More generally, simpler tasks often show abilities earlier.",
      },
    ],
  },
  {
    name: "Concrete operational",
    ages: "about 7 to 11",
    piaget: "Children reason logically about real, concrete objects. They pass conservation.",
    later: [
      {
        claim: "Children reason more logically about concrete problems with age.",
        verdict: "holds",
        note: "Children do think differently from adults, and their reasoning grows. That central picture remains standard.",
      },
      {
        claim: "This arrives as a sharp, all-at-once stage.",
        verdict: "revised",
        note: "Children move unevenly and differ by topic, task and culture. Some researchers, such as Robert Siegler, model change as overlapping waves rather than steps.",
      },
    ],
  },
  {
    name: "Formal operational",
    ages: "about 11 onward",
    piaget: "Adolescents become able to reason abstractly and about hypothetical possibilities.",
    later: [
      {
        claim: "Everyone, everywhere, reaches formal operations.",
        verdict: "revised",
        note: "The idea that formal operations are universal does not hold up well.",
      },
    ],
  },
];

const W = 640;
const H = 92;

export function PiagetStagesRevisited() {
  const [sel, setSel] = useState(0);
  const st = STAGES[sel];
  const segW = (W - 20) / STAGES.length;

  return (
    <Frame
      title="Piaget's stages, then and now"
      caption="Choose a stage to compare Piaget's claim with what later studies suggest. The verdicts summarise this lesson's research brief; the ages are Piaget's approximate ones."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Four Piagetian stages in order. Selected: ${st.name}, ${st.ages}.`}>
        {STAGES.map((s, i) => (
          <g key={s.name}>
            <rect x={10 + i * segW + 2} y={14} width={segW - 4} height={46} rx="8" fill={i === sel ? C.a : "none"} stroke={i === sel ? C.a : C.soft} opacity={i === sel ? 0.9 : 0.6} />
            <text x={10 + i * segW + segW / 2} y={36} textAnchor="middle" fontSize="13" fontWeight="600" fill={i === sel ? "white" : "currentColor"}>
              {s.name}
            </text>
            <text x={10 + i * segW + segW / 2} y={52} textAnchor="middle" fontSize="11" fill={i === sel ? "white" : C.soft}>
              {s.ages}
            </text>
            <g>
              {s.later.map((l, j) => (
                <circle key={j} cx={10 + i * segW + segW / 2 + (j - (s.later.length - 1) / 2) * 16} cy={76} r={5} fill={VERDICT[l.verdict].colour} />
              ))}
            </g>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choose a stage">
        {STAGES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={i === sel}
            onClick={() => setSel(i)}
            className={`rounded-full border px-3 py-1 text-sm ${i === sel ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p>
          <strong>Piaget said:</strong> {st.piaget}
        </p>
        <ul className="mt-2 space-y-2">
          {st.later.map((l) => (
            <li key={l.claim}>
              <span className="font-medium" style={{ color: VERDICT[l.verdict].colour }}>
                {VERDICT[l.verdict].label}:
              </span>{" "}
              {l.claim} <span className="text-muted">{l.note}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
        {(Object.keys(VERDICT) as Verdict[]).map((v) => (
          <span key={v} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: VERDICT[v].colour }} />
            {VERDICT[v].label}
          </span>
        ))}
      </div>
    </Frame>
  );
}
