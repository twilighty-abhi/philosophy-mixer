"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A summary of the models in lesson w3-l1, taken from its research brief. Not data.
type Status = "supported" | "partial" | "revised" | "failed";

const STATUS: Record<Status, { label: string; colour: string }> = {
  supported: { label: "Well supported as a risk factor", colour: C.good },
  partial: { label: "Partly supported, still debated", colour: C.a },
  revised: { label: "Finding stands, explanation reversed", colour: C.b },
  failed: { label: "Failed in large samples", colour: C.bad },
};

const MODELS: { id: string; name: string; short: string; claim: string; evidence: string; gap: string; status: Status }[] = [
  {
    id: "beck",
    name: "Beck's cognitive model",
    short: "Cognitive",
    claim: "Negative schemas bias how events are read. The cognitive triad is a negative view of the self, the world and the future.",
    evidence: "Depressed people do show negative biases and rumination. Beck's 2008 review links the model to an over-reactive amygdala and less active prefrontal regions.",
    gap: "Whether the biases help cause episodes or are produced by low mood is still debated.",
    status: "partial",
  },
  {
    id: "lh1967",
    name: "Learned helplessness (1967)",
    short: "Helplessness",
    claim: "Animals given inescapable shock learn that outcomes are uncontrollable, so they stop trying to escape.",
    evidence: "The failure-to-escape finding was confirmed in later work.",
    gap: "In 2016 the original authors said the theory \"got it backward\": the passivity is not learned.",
    status: "revised",
  },
  {
    id: "lh2016",
    name: "Control model (2016 revision)",
    short: "Control",
    claim: "Passivity is the default response to prolonged adversity, driven by the dorsal raphe. What is learned is control, detected by the medial prefrontal cortex, which inhibits passivity.",
    evidence: "Built on fifty years of animal neuroscience, reviewed by Maier and Seligman.",
    gap: "Mostly animal evidence. Human parallels are suggestive rather than proven.",
    status: "partial",
  },
  {
    id: "stress",
    name: "Life stress, rumination, support",
    short: "Stress",
    claim: "Major losses, chronic strain and a ruminative habit raise risk; social support protects.",
    evidence: "These predict depressive episodes. In a meta-analysis of 31 data sets (38,802 people), life stress was a strong risk factor.",
    gap: "Risk factors, not simple causes: most people facing a major loss do not become depressed.",
    status: "supported",
  },
  {
    id: "bio",
    name: "Biological ideas",
    short: "Biology",
    claim: "Stress-hormone (HPA axis) problems, inflammation, disrupted sleep and daily rhythms, or altered reward processing contribute.",
    evidence: "Evidence for each is partial.",
    gap: "No biomarker predicts depression in an individual. The serotonin hypothesis has its own lesson later.",
    status: "partial",
  },
  {
    id: "gene",
    name: "One gene variant times stress (5-HTTLPR)",
    short: "5-HTTLPR",
    claim: "Carriers of the short version of 5-HTTLPR are more likely to become depressed after stressful events (Caspi 2003, 847 people).",
    evidence: "No interaction in 31 pooled data sets (38,802 people) or in preregistered tests of samples up to 443,264.",
    gap: "Likely a false positive from small samples, flexible analysis and publication bias.",
    status: "failed",
  },
];

export function DepressionModelsCompared() {
  const [pick, setPick] = useState("beck");
  const m = MODELS.find((x) => x.id === pick) ?? MODELS[0];
  const s = STATUS[m.status];
  const W = 640;
  const H = 120;
  const colW = W / MODELS.length;

  return (
    <Frame
      title="Models of depression, side by side"
      caption="A summary of the evidence described in this lesson, not a scoring system. The status labels are plain-language summaries of the research brief; they are not ratings from any single review."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a model">
        {MODELS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setPick(x.id)}
            aria-pressed={pick === x.id}
            className={`rounded-full border px-3 py-1 text-sm ${pick === x.id ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Status of six models of depression. ${MODELS.map((x) => `${x.name}: ${STATUS[x.status].label}`).join(". ")}. Selected: ${m.name}.`}
      >
        {MODELS.map((x, i) => {
          const cx = colW * i + colW / 2;
          const st = STATUS[x.status];
          const on = x.id === pick;
          return (
            <g key={x.id}>
              <rect x={colW * i + 6} y={10} width={colW - 12} height={70} rx={10} fill={st.colour} opacity={on ? 0.9 : 0.25} />
              <text x={cx} y={50} textAnchor="middle" fontSize="13" fontWeight={on ? 700 : 500} fill={on ? "#fff" : "currentColor"}>
                {x.short}
              </text>
              {on && <path d={`M ${cx - 8} 86 L ${cx + 8} 86 L ${cx} 96 Z`} fill={st.colour} />}
            </g>
          );
        })}
        <text x={W / 2} y={114} textAnchor="middle" fontSize="11" fill={C.soft}>
          Colour shows how each idea has fared. Use the buttons above to see the details.
        </text>
      </svg>
      <div className="mt-2 rounded-lg border border-line p-4 text-sm" aria-live="polite">
        <p className="font-semibold">{m.name}</p>
        <p className="mt-1">
          <span className="inline-block rounded-full px-2 py-0.5 text-xs font-semibold text-white" style={{ background: s.colour }}>
            {s.label}
          </span>
        </p>
        <dl className="mt-3 grid gap-2 sm:grid-cols-[8rem_1fr]">
          <dt className="text-muted">What it claims</dt>
          <dd>{m.claim}</dd>
          <dt className="text-muted">Evidence</dt>
          <dd>{m.evidence}</dd>
          <dt className="text-muted">The catch</dt>
          <dd>{m.gap}</dd>
        </dl>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs">
        {(Object.keys(STATUS) as Status[]).map((k) => (
          <span key={k} className="flex items-center gap-1">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: STATUS[k].colour }} />
            {STATUS[k].label}
          </span>
        ))}
      </div>
    </Frame>
  );
}
