"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type PartId = "title" | "abstract" | "intro" | "introLast" | "method" | "results" | "figures" | "discussion" | "conclusion" | "references";
type Mode = "parts" | "p1" | "p2" | "p3";
type Level = "read" | "glance" | "skip";

const PARTS: Record<PartId, { label: string; job: string; ask: string }> = {
  title: { label: "Title", job: "Names the topic, and often the main claim.", ask: "Does the title claim more than one study could show?" },
  abstract: { label: "Abstract", job: "The authors' own short summary. Not evidence.", ask: "What is the claim? Which details are missing, such as the number of participants?" },
  intro: { label: "Introduction", job: "What is already known, and the gap this study fills.", ask: "Is the background fair, or does it only cite work that agrees?" },
  introLast: { label: "End of the introduction", job: "Usually states the question and the hypotheses: what the authors expected to find.", ask: "What exactly was the question? Is it the same question the headline answers?" },
  method: { label: "Method", job: "Who took part, how many and how recruited; the design; exactly what was measured and how.", ask: "How many people, from what population? Was there random assignment? Was it preregistered? What does the measure really capture?" },
  results: { label: "Results text", job: "The statistical tests and the numbers.", ask: "How big is the effect, and how uncertain? Did they test many things and report only some?" },
  figures: { label: "Figures and tables", job: "The data in pictures. Often the quickest way to see what was found.", ask: "What is on each axis? How big are the differences really, compared with the spread?" },
  discussion: { label: "Discussion", job: "The authors' interpretation, limitations and ideas for future work.", ask: "Could anything else explain the result? Do the limitations they admit undercut the claim?" },
  conclusion: { label: "Conclusion", job: "The take-home message, often the last paragraph of the discussion.", ask: "Does the conclusion go further than the data?" },
  references: { label: "References", job: "The earlier work the paper relies on.", ask: "Do you recognise any? Which would be worth following up?" },
};

const MODES: Record<Mode, { label: string; time?: string; goal?: string; plan?: Partial<Record<PartId, Level>> }> = {
  parts: { label: "Explore the parts" },
  p1: {
    label: "Pass 1",
    time: "about 5 to 10 minutes",
    goal: "Say in one sentence what the paper claims, and decide whether it deserves more time. Also read every section heading.",
    plan: { title: "read", abstract: "read", introLast: "read", figures: "glance", conclusion: "read", references: "glance" },
  },
  p2: {
    label: "Pass 2",
    time: "up to an hour",
    goal: "Read with care but skip the finest detail. Study the figures and tables. Note unfamiliar terms and references to follow up.",
    plan: { title: "read", abstract: "read", intro: "read", introLast: "read", method: "read", results: "glance", figures: "read", discussion: "read", conclusion: "read", references: "glance" },
  },
  p3: {
    label: "Pass 3",
    time: "about 4 to 5 hours for a beginner, about 1 hour for an experienced reader",
    goal: "Only for papers you must master. Rebuild the study in your head: what would you have done, and where would your results differ?",
    plan: { title: "read", abstract: "read", intro: "read", introLast: "read", method: "read", results: "read", figures: "read", discussion: "read", conclusion: "read", references: "read" },
  },
};

// Layout of the mock page. Each block is drawn as a few grey "text" lines.
const W = 300;
const H = 460;
const BLOCKS: { id: PartId; y: number; h: number; lines: number; heading?: string; kind?: "box" | "figure" }[] = [
  { id: "title", y: 14, h: 26, lines: 0 },
  { id: "abstract", y: 52, h: 50, lines: 4, kind: "box" },
  { id: "intro", y: 126, h: 38, lines: 3, heading: "Introduction" },
  { id: "introLast", y: 166, h: 22, lines: 2 },
  { id: "method", y: 212, h: 50, lines: 4, heading: "Method" },
  { id: "results", y: 286, h: 22, lines: 2, heading: "Results" },
  { id: "figures", y: 312, h: 46, lines: 0, kind: "figure" },
  { id: "discussion", y: 382, h: 22, lines: 2, heading: "Discussion" },
  { id: "conclusion", y: 406, h: 14, lines: 1 },
  { id: "references", y: 434, h: 18, lines: 2, heading: "References" },
];

export function PaperAnatomyPasses() {
  const [mode, setMode] = useState<Mode>("parts");
  const [sel, setSel] = useState<PartId>("method");
  const plan = MODES[mode].plan;
  const levelOf = (id: PartId): Level | undefined => (plan ? (plan[id] ?? "skip") : undefined);
  const headingsLit = mode === "p1" || mode === "p2" || mode === "p3";

  function fillFor(id: PartId) {
    const lv = levelOf(id);
    if (!lv) return sel === id ? "color-mix(in oklab, #2f7ed8 22%, transparent)" : "transparent";
    if (lv === "read") return "color-mix(in oklab, #2f7ed8 24%, transparent)";
    if (lv === "glance") return "color-mix(in oklab, #e07b39 22%, transparent)";
    return "transparent";
  }
  const opacityFor = (id: PartId) => (levelOf(id) === "skip" ? 0.3 : 1);

  const readList = plan ? (Object.keys(PARTS) as PartId[]).filter((id) => plan[id]) : [];
  const aria =
    mode === "parts"
      ? `Diagram of a research paper. Selected part: ${PARTS[sel].label}.`
      : `${MODES[mode].label}: read ${readList.filter((id) => plan?.[id] === "read").map((id) => PARTS[id].label).join(", ")}; glance at ${readList.filter((id) => plan?.[id] === "glance").map((id) => PARTS[id].label).join(", ") || "nothing"}.`;

  return (
    <Frame
      title="Anatomy of a paper, and what each pass reads"
      caption="A diagram of a typical empirical psychology paper, not a real one. Pass timings are from Keshav (2007). Blue means read; orange means glance or scan; faded means skip for now."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MODES) as Mode[]).map((k) => (
          <Pill key={k} active={mode === k} onClick={() => setMode(k)}>
            {MODES[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-sm justify-self-center" role="img" aria-label={aria}>
          <rect x={1} y={1} width={W - 2} height={H - 2} rx={6} fill="none" stroke={C.grid} strokeWidth={2} />
          {BLOCKS.filter((b) => b.heading).map((b) => (
            <text key={`h-${b.id}`} x={20} y={b.y - 6} fontSize="12" fontWeight={700} fill={headingsLit ? C.a : "currentColor"}>
              {b.heading}
            </text>
          ))}
          {BLOCKS.map((b) => (
            <g key={b.id} opacity={opacityFor(b.id)} style={{ transition: "opacity 300ms", cursor: "pointer" }} onClick={() => setSel(b.id)}>
              <rect
                x={14}
                y={b.y}
                width={W - 28}
                height={b.h}
                rx={4}
                fill={fillFor(b.id)}
                stroke={sel === b.id ? C.a : b.kind === "box" ? C.grid : "transparent"}
                strokeWidth={sel === b.id ? 2 : 1}
                style={{ transition: "fill 300ms" }}
              />
              {b.id === "title" && (
                <>
                  <rect x={30} y={b.y + 6} width={W - 60} height={8} rx={2} fill="currentColor" opacity={0.7} />
                  <rect x={80} y={b.y + 18} width={W - 160} height={4} rx={2} fill={C.soft} />
                </>
              )}
              {Array.from({ length: b.lines }, (_, i) => (
                <rect key={i} x={22} y={b.y + 6 + i * 10} width={i === b.lines - 1 ? (W - 44) * 0.6 : W - 44} height={4} rx={2} fill={C.soft} opacity={0.6} />
              ))}
              {b.kind === "figure" && (
                <g>
                  {[0.5, 0.8, 0.35, 0.65].map((v, i) => (
                    <rect key={i} x={40 + i * 26} y={b.y + 40 - v * 32} width={16} height={v * 32} fill={i % 2 ? C.b : C.a} opacity={0.8} />
                  ))}
                  <line x1={34} x2={150} y1={b.y + 40} y2={b.y + 40} stroke={C.soft} />
                  {[0, 1, 2, 3].map((r) => (
                    <rect key={r} x={170} y={b.y + 6 + r * 9} width={100} height={4} rx={1} fill={C.soft} opacity={0.6} />
                  ))}
                </g>
              )}
            </g>
          ))}
        </svg>
        <div className="text-sm">
          {mode !== "parts" && (
            <div className="mb-3 rounded-lg border border-line p-3">
              <p>
                <strong>{MODES[mode].label}</strong> <span className="text-muted">({MODES[mode].time})</span>
              </p>
              <p className="mt-1">{MODES[mode].goal}</p>
            </div>
          )}
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PARTS) as PartId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSel(id)}
                aria-pressed={sel === id}
                className={`rounded border px-2 py-0.5 text-xs ${sel === id ? "border-foreground" : "border-line"}`}
              >
                {PARTS[id].label}
                {plan && <span className="text-muted"> · {levelOf(id) === "read" ? "read" : levelOf(id) === "glance" ? "glance" : "skip"}</span>}
              </button>
            ))}
          </div>
          <div className="mt-3" aria-live="polite">
            <p className="font-semibold">{PARTS[sel].label}</p>
            <p className="mt-1">
              <span className="text-muted">What it is for: </span>
              {PARTS[sel].job}
            </p>
            <p className="mt-1">
              <span className="text-muted">What to ask here: </span>
              {PARTS[sel].ask}
            </p>
          </div>
        </div>
      </div>
    </Frame>
  );
}
