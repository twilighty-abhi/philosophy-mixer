"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Status = "intact" | "impaired" | "partial";
type Task = { id: string; label: string; after: Status; system: string; detail: string };


const TASKS: Task[] = [
  {
    id: "stm",
    label: "Hold a conversation, repeat a few digits",
    after: "intact",
    system: "Short-term memory",
    detail: "Largely intact. He could keep a conversation going and repeat digits, which suggested short-term holding does not depend on the removed tissue.",
  },
  {
    id: "iq",
    label: "General intelligence",
    after: "intact",
    system: "Reasoning",
    detail: "Largely intact. The damage took away new memories, not the ability to think.",
  },
  {
    id: "new",
    label: "Remember someone you met ten minutes ago",
    after: "impaired",
    system: "Declarative memory (new)",
    detail: "Lost. He could no longer form new lasting memories of events: anterograde amnesia.",
  },
  {
    id: "recent",
    label: "Remember the years just before surgery",
    after: "partial",
    system: "Declarative memory (recent past)",
    detail: "Partly lost: a limited retrograde amnesia. One editor's introduction to a reprint of the 1957 paper says memory was intact for events from before about 19 months before surgery.",
  },
  {
    id: "old",
    label: "Remember much of earlier life",
    after: "intact",
    system: "Declarative memory (distant past)",
    detail: "Much of it stayed. Older memories seemed to depend less on the removed regions than recent ones.",
  },
  {
    id: "skill",
    label: "Get better at mirror drawing over three days",
    after: "intact",
    system: "Non-declarative memory (skill)",
    detail: "His error scores fell across days, yet he did not recall having done the task. This result is known here only through a secondary review, not Milner's original report.",
  },
];

const EVENTS = [
  { year: 1953, text: "Surgery removes both medial temporal lobes" },
  { year: 1957, text: "Scoville and Milner report the memory loss" },
  { year: 1962, text: "Milner: mirror-drawing skill improves" },
  { year: 2002, text: "Corkin reviews decades of work" },
  { year: 2008, text: "H.M. dies; his brain is studied in detail" },
];

const COLOUR: Record<Status, string> = { intact: C.good, impaired: C.bad, partial: C.b };
const WORD: Record<Status, string> = { intact: "works", impaired: "fails", partial: "partly fails" };

export function HMLesionExplorer() {
  const [after, setAfter] = useState(true);
  const [pick, setPick] = useState("new");
  const t = TASKS.find((k) => k.id === pick) ?? TASKS[0];
  const status = (k: Task): Status => (after ? k.after : "intact");

  return (
    <Frame
      title="Explore: what H.M. lost, and what he kept"
      caption="A simplified diagram, not to scale. The removed region lies on the inner surface of each temporal lobe, so a side view can only show roughly where it is. Switch between before and after surgery, then click a task."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={!after} onClick={() => setAfter(false)}>Before surgery</Pill>
        <Pill active={after} onClick={() => setAfter(true)}>After surgery (1953)</Pill>
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-[1fr_1.1fr]">
        <svg viewBox="0 0 320 230" className="w-full" role="img" aria-label={`Side view of a brain ${after ? "with the medial temporal lobe region marked as removed" : "with the medial temporal lobe region intact"}.`}>
          <path d="M60,130 C40,70 110,20 180,28 C250,34 300,80 290,135 C285,165 255,175 230,172 C215,190 180,196 150,186 C120,192 80,176 60,130 Z" fill="none" stroke="currentColor" strokeWidth={2} />
          <path d="M232,172 C250,182 270,196 252,210 C236,220 205,210 200,192" fill="none" stroke="currentColor" strokeWidth={2} />
          <path d="M172,190 L178,226" stroke="currentColor" strokeWidth={6} strokeLinecap="round" />
          <text x={240} y={224} fontSize="10" fill={C.soft}>cerebellum</text>
          <text x={70} y={80} fontSize="10" fill={C.soft}>front</text>
          <ellipse cx={150} cy={160} rx={34} ry={12} fill={after ? C.bad : C.a} fillOpacity={after ? 0.45 : 0.25} stroke={after ? C.bad : C.a} strokeDasharray={after ? "4 3" : undefined} />
          <text x={150} y={142} textAnchor="middle" fontSize="10" fill="currentColor">medial temporal lobe</text>
          <text x={150} y={180} textAnchor="middle" fontSize="9" fill={C.soft}>(incl. hippocampus)</text>
          {after && (
            <text x={150} y={110} textAnchor="middle" fontSize="11" fontWeight={700} fill={C.bad}>removed on both sides</text>
          )}
        </svg>
        <ul className="space-y-1 text-sm">
          {TASKS.map((k) => (
            <li key={k.id}>
              <button
                type="button"
                aria-pressed={pick === k.id}
                onClick={() => setPick(k.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-left ${pick === k.id ? "border-foreground" : "border-line hover:border-foreground/40"}`}
              >
                <span>{k.label}</span>
                <span className="shrink-0 font-semibold" style={{ color: COLOUR[status(k)] }}>
                  {WORD[status(k)]}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p className="font-semibold">
          {t.label} <span className="font-normal text-muted">· {t.system}</span>
        </p>
        <p className="mt-1">{after ? t.detail : "Before surgery, memory was not his problem. The operation was done to treat severe epilepsy. Switch to after surgery to see what changed."}</p>
      </div>
      <svg viewBox={`0 0 640 ${EVENTS.length * 28 + 8}`} className="mt-4 w-full" role="img" aria-label={`Timeline: ${EVENTS.map((e) => `${e.year}, ${e.text}`).join("; ")}.`}>
        <line x1={70} x2={70} y1={14} y2={EVENTS.length * 28 - 6} stroke={C.soft} strokeWidth={2} />
        {EVENTS.map((e, i) => (
          <g key={e.year}>
            <circle cx={70} cy={14 + i * 28} r={5} fill={C.a} />
            <text x={56} y={18 + i * 28} textAnchor="end" fontSize="13" fontWeight={600} fill="currentColor">
              {e.year}
            </text>
            <text x={86} y={18 + i * 28} fontSize="13" fill="currentColor">
              {e.text}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}
