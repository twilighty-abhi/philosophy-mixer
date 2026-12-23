"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Garrett (2011): of the first 250 US DNA exonerations, 40 involved false confessions (16%),
// and 38 of those 40 contained rich, accurate crime details. Figures as reported in secondary
// summaries of Garrett's work.
const TOTAL = 250;
const FALSE_CONF = 40;
const DETAILED = 38;
const COLS = 25;
const ROWS = TOTAL / COLS;

type Mode = "all" | "confessions" | "details";

const MODES: Record<Mode, string> = {
  all: "All 250 exonerations",
  confessions: "Those with a false confession",
  details: "Confessions with accurate details",
};

export function ConfessionExonerationDots() {
  const [mode, setMode] = useState<Mode>("confessions");
  const cell = 24;
  const W = COLS * cell;
  const H = ROWS * cell;

  const colour = (i: number) => {
    if (mode === "all") return C.a;
    if (i >= FALSE_CONF) return C.grid;
    if (mode === "confessions") return C.bad;
    return i < DETAILED ? C.bad : C.b;
  };

  const label =
    mode === "all"
      ? "250 dots, one for each of the first 250 DNA exonerations in the US."
      : mode === "confessions"
        ? "250 dots, 40 highlighted: the exonerations that involved a false confession, 16 percent."
        : "Of the 40 false confessions, 38 are highlighted because they contained rich, accurate details of the crime; 2 did not.";

  return (
    <Frame
      title="False confessions among the first 250 US DNA exonerations"
      caption="Each dot is one person later cleared by DNA evidence. Figures from Garrett (2011), as reported in summaries of his work. These are cases already known to be wrong, so they cannot tell you how often confessions in general are false."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MODES) as Mode[]).map((k) => (
          <Pill key={k} active={mode === k} onClick={() => setMode(k)}>
            {MODES[k]}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        {Array.from({ length: TOTAL }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          return <circle key={i} cx={col * cell + cell / 2} cy={row * cell + cell / 2} r={cell * 0.36} fill={colour(i)} />;
        })}
      </svg>
      <p className="mt-2 text-sm">
        {mode === "all" && (
          <>
            <strong>250</strong> people convicted and later exonerated by DNA testing.
          </>
        )}
        {mode === "confessions" && (
          <>
            <strong>40</strong> of the 250 (<strong>16%</strong>) had confessed to a crime they did not commit.
          </>
        )}
        {mode === "details" && (
          <>
            In <strong>38</strong> of those 40 confessions, the statement contained rich, accurate details of the crime. Garrett attributes this to
            contamination: the details came from the investigation, not from the person&apos;s own knowledge.
          </>
        )}
      </p>
    </Frame>
  );
}
