"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Dates from Macmillan (2008), as summarised in this module's research brief.
type Event = { from: number; to?: number; label: string; detail: string };

const RECORD: Event[] = [
  { from: 1848, label: "1848: the accident", detail: "An iron rod passes through Gage's skull. His doctor, Harlow, records real changes: he is impatient and 'fitful', and friends say he is 'no longer Gage'." },
  { from: 1849, to: 1850.5, label: "About 18 months: coach service, Hanover, New Hampshire", detail: "Gage works for a coach service in Hanover, New Hampshire, for about 18 months." },
  { from: 1852, to: 1859, label: "1852 or 1854 to 1859: Chile", detail: "He drives stagecoaches in Chile for years. Harlow dated the move to 1852; a surviving object suggests 1854." },
  { from: 1859, label: "1859: San Francisco", detail: "He returns to the United States, to San Francisco." },
  { from: 1860.4, label: "May 1860: death", detail: "Gage dies about 11.5 years after the injury." },
];

const POPULAR: Event[] = [
  { from: 1848, label: "1848: the accident", detail: "An iron rod passes through Gage's skull." },
  { from: 1849, to: 1860.4, label: "The rest of his life, in the retelling", detail: "Popular versions say he became a violent, irresponsible man. The years of steady work, and Chile, are usually left out." },
];

const W = 640;
const H = 150;
const X0 = 1847.5;
const X1 = 1861;
const x = (yr: number) => 20 + ((yr - X0) / (X1 - X0)) * (W - 40);

export function GageTimeline() {
  const [view, setView] = useState<"popular" | "record">("popular");
  const [pick, setPick] = useState(0);
  const events = view === "record" ? RECORD : POPULAR;
  const sel = events[Math.min(pick, events.length - 1)];

  return (
    <Frame
      title="Phineas Gage: the story versus the record"
      caption="Dates as given by Macmillan (2008), who went back to the records of the case; the bar for the coach job is placed approximately. Select an event to read it. A separate check found that of 21 textbooks covering Gage, only 4 mention his years in Chile."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "popular"} onClick={() => { setView("popular"); setPick(0); }}>
          The popular story
        </Pill>
        <Pill active={view === "record"} onClick={() => { setView("record"); setPick(0); }}>
          What the records show
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Timeline from 1848 to 1860, ${view === "record" ? "as the records show it" : "as the popular story tells it"}, with ${events.length} events.`}
      >
        <line x1={x(1848)} x2={x(1860.6)} y1={90} y2={90} stroke={C.soft} />
        {[1848, 1850, 1852, 1854, 1856, 1858, 1860].map((yr) => (
          <g key={yr}>
            <line x1={x(yr)} x2={x(yr)} y1={86} y2={94} stroke={C.soft} />
            <text x={x(yr)} y={112} textAnchor="middle" fontSize="11" fill={C.soft}>
              {yr}
            </text>
          </g>
        ))}
        {events.map((e, i) => {
          const active = sel === e;
          const colour = view === "popular" && i === 1 ? C.bad : C.a;
          return e.to ? (
            <rect key={i} x={x(e.from)} y={62 - (i % 2) * 22} width={x(e.to) - x(e.from)} height={14} rx={4} fill={colour} opacity={active ? 1 : 0.45} />
          ) : (
            <circle key={i} cx={x(e.from)} cy={90} r={active ? 8 : 6} fill={colour} opacity={active ? 1 : 0.6} />
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {events.map((e, i) => (
          <button
            key={e.label}
            type="button"
            onClick={() => setPick(i)}
            aria-pressed={sel === e}
            className={`rounded-lg border px-2 py-1 text-left text-xs ${sel === e ? "border-foreground" : "border-line"}`}
          >
            {e.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        {sel.detail}
      </p>
    </Frame>
  );
}
