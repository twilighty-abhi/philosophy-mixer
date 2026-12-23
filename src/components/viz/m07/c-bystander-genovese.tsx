"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Sources: lesson brief w6-l1 (Manning, Levine and Collins 2007, abstract and full text read).
type View = "told" | "record";

const ROWS: { topic: string; told: string; record: string }[] = [
  {
    topic: "How many witnesses",
    told: "38 neighbours.",
    record: "No evidence for 38. Five witnesses from the apartments were called at the trial; three had seen Genovese and her attacker together.",
  },
  {
    topic: "What they saw",
    told: "They watched the murder.",
    record: "No evidence that witnesses saw the murder itself.",
  },
  {
    topic: "What they did",
    told: "Nothing.",
    record: "No evidence that witnesses stayed inactive. A later account says a neighbour, Sophie Farrar, phoned the police and went to her. The authors call such later accounts not conclusive.",
  },
  {
    topic: "When police arrived",
    told: "Not part of the popular story.",
    record: "Genovese was reported to be still alive.",
  },
  {
    topic: "How settled is it",
    told: "Told as a simple fact for decades.",
    record: "The \"38 passive witnesses\" version is unsupported. The full sequence of events is still not known for certain.",
  },
];

const W = 640;
const H = 170;

export function BystanderGenoveseRecord() {
  const [view, setView] = useState<View>("told");
  const n = view === "told" ? 38 : 5;
  const cols = 19;
  const r = 11;
  const gap = 32;
  const x0 = 28;
  const y0 = 28;

  return (
    <Frame
      title="The Kitty Genovese story: as told, and what the record shows"
      caption="Each dot is a witness. The record view uses the trial record as reviewed by Manning, Levine and Collins (2007). The dashed circle is a neighbour named only in a later account, which the authors treat as not conclusive."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "told"} onClick={() => setView("told")}>
          The story as told
        </Pill>
        <Pill active={view === "record"} onClick={() => setView("record")}>
          What the record shows
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          view === "told"
            ? "38 dots, one for each of the 38 neighbours the popular story says watched and did nothing."
            : "5 dots for the witnesses from the apartments called at the trial, 3 of them highlighted as having seen Genovese and her attacker together, plus one dashed circle for a neighbour named in a later, not conclusive account as having phoned the police and gone to her."
        }
      >
        {Array.from({ length: n }, (_, i) => {
          const cx = x0 + (i % cols) * gap;
          const cy = y0 + Math.floor(i / cols) * gap;
          const eye = view === "record" && i < 3;
          return (
            <circle
              key={`${view}-${i}`}
              cx={cx}
              cy={cy}
              r={r}
              fill={view === "told" ? C.bad : eye ? C.a : "none"}
              stroke={view === "told" ? C.bad : C.a}
              strokeWidth="2"
              opacity={view === "told" ? 0.8 : 1}
            />
          );
        })}
        {view === "record" && (
          <g>
            <circle cx={x0 + 6 * gap} cy={y0} r={r} fill="none" stroke={C.good} strokeWidth="2" strokeDasharray="4 3" />
            <text x={x0 + 6 * gap + 18} y={y0 + 4} fontSize="12" fill="currentColor">
              later account: phoned police and went to her
            </text>
            <text x={x0 - 11} y={y0 + 40} fontSize="12" fill={C.soft}>
              filled: saw Genovese and her attacker together (3)
            </text>
            <text x={x0 - 11} y={y0 + 58} fontSize="12" fill={C.soft}>
              all five: apartment witnesses called at the trial
            </text>
          </g>
        )}
        <text x={x0 - 11} y={H - 12} fontSize="13" fill="currentColor" fontWeight="600">
          {view === "told" ? "38 witnesses, all watching, none acting" : "5 trial witnesses; no evidence that any of them watched the murder and did nothing"}
        </text>
      </svg>
      <dl className="mt-3 grid gap-2 text-sm">
        {ROWS.map((row) => (
          <div key={row.topic} className="grid gap-1 border-t border-line pt-2 sm:grid-cols-[10rem_1fr]">
            <dt className="text-muted">{row.topic}</dt>
            <dd>{view === "told" ? row.told : row.record}</dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
}
