"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Outcome = "original" | "failed" | "partial" | "mixed" | "pending";

const OUT: Record<Outcome, { label: string; colour: string }> = {
  original: { label: "Original positive finding", colour: C.a },
  failed: { label: "Replication failed", colour: C.bad },
  partial: { label: "Partly failed", colour: C.b },
  mixed: { label: "Meta-analysis: mixed", colour: "#7c3aed" },
  pending: { label: "Ongoing, no results", colour: C.soft },
};

const ROWS: { who: string; year: number; n: string; outcome: Outcome; detail: string }[] = [
  {
    who: "Onishi and Baillargeon",
    year: 2005,
    n: "56 infants, 15 months",
    outcome: "original",
    detail: "Violation-of-expectation task. Babies looked longer when an actor searched where she should not have believed the toy was. No registered replication of this version was found.",
  },
  {
    who: "Kovács, Téglás and Endress",
    year: 2010,
    n: "7-month-olds and adults",
    outcome: "original",
    detail: "Adults' reaction times and babies' looking times were affected by what another agent believed. No replication of this specific task was found, so its status is unconfirmed.",
  },
  {
    who: "Kulke and colleagues",
    year: 2018,
    n: "Sample sizes not in abstract",
    outcome: "failed",
    detail: "Preregistered test of four influential anticipatory-looking tasks with original materials. Only one replicated, it stopped replicating once confounds were removed, and the tasks did not correlate with each other.",
  },
  {
    who: "Dörrenberg, Rakoczy and Liszkowski",
    year: 2018,
    n: "66 children aged 24 months",
    outcome: "partial",
    detail: "Four measures. Anticipatory looking and interaction tasks did not replicate. Looking-time and pupil measures showed some sensitivity, but it depended on presentation order, and the measures did not correlate.",
  },
  {
    who: "Schuwerk and colleagues",
    year: 2018,
    n: "48 and 78 children; 115 adults",
    outcome: "failed",
    detail: "Replicated an anticipatory-looking task. It failed with 2 to 3-year-olds (48) and again with 25-month-olds (78), but worked with adults (115).",
  },
  {
    who: "Barone, Corradi and Gomila",
    year: 2019,
    n: "56 conditions, 1,469 infants",
    outcome: "mixed",
    detail: "Meta-analysis. Correct responses were about 1.76 times as likely as incorrect ones overall, but the effect shrank with publication year, differed by method, and showed signs that small-effect studies went unpublished.",
  },
  {
    who: "Kampis and colleagues",
    year: 2021,
    n: "160 children aged 24 to 26 months, two labs",
    outcome: "failed",
    detail: "Preregistered direct replication run with two of the original authors. No evidence of action anticipation. The authors said the method cannot test false belief in 2-year-olds, but this does not show infants lack theory of mind.",
  },
  {
    who: "ManyBabies 2",
    year: 2023,
    n: "Over 1,000 infants planned",
    outcome: "pending",
    detail: "A multi-lab project testing an anticipatory-looking task with 18 to 27-month-olds. No published results were found, so its outcome is unknown.",
  },
];

const W = 640;
const ROW = 30;
const H = ROWS.length * ROW + 34;
const X0 = 250;
const X1 = W - 20;
const x = (yr: number) => X0 + ((yr - 2004) / (2024 - 2004)) * (X1 - X0);

export function InfantTomRecord() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <Frame
      title="The infant false-belief record"
      caption="Studies from this lesson's research brief, by year. Choose a study to read what it found. The two blue dots are the kind of result that started the debate; the red and orange ones are attempts to repeat related tasks."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Timeline of ${ROWS.length} infant false-belief studies from 2005 to the ongoing ManyBabies 2. ${ROWS.map((r) => `${r.who} ${r.year}: ${OUT[r.outcome].label}`).join("; ")}.`}>
        {[2005, 2010, 2015, 2020].map((yr) => (
          <g key={yr}>
            <line x1={x(yr)} x2={x(yr)} y1={6} y2={H - 26} stroke={C.grid} />
            <text x={x(yr)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {yr}
            </text>
          </g>
        ))}
        <text x={x(2023)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
          ongoing
        </text>
        {ROWS.map((r, i) => {
          const cy = 18 + i * ROW;
          return (
            <g key={r.who} opacity={sel === null || sel === i ? 1 : 0.45}>
              <text x={X0 - 12} y={cy + 4} textAnchor="end" fontSize="12" fill="currentColor">
                {r.who.length > 30 ? r.who.slice(0, 28) + "…" : r.who}
              </text>
              <circle cx={x(r.year)} cy={cy} r={8} fill={OUT[r.outcome].colour} stroke={r.outcome === "pending" ? "currentColor" : "none"} strokeDasharray="3 2" />
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Choose a study">
        {ROWS.map((r, i) => (
          <button
            key={r.who}
            type="button"
            aria-pressed={sel === i}
            onClick={() => setSel(sel === i ? null : i)}
            className={`rounded-full border px-3 py-1 text-xs ${sel === i ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {r.who.split(/,| and /)[0]} {r.outcome === "pending" ? "" : r.year}
          </button>
        ))}
      </div>
      {sel !== null && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p className="font-medium">
            {ROWS[sel].who} {ROWS[sel].outcome === "pending" ? "(ongoing)" : `(${ROWS[sel].year})`} ·{" "}
            <span style={{ color: OUT[ROWS[sel].outcome].colour }}>{OUT[ROWS[sel].outcome].label}</span>
          </p>
          <p className="text-muted">{ROWS[sel].n}</p>
          <p className="mt-1">{ROWS[sel].detail}</p>
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
        {(Object.keys(OUT) as Outcome[]).map((o) => (
          <span key={o} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: OUT[o].colour }} />
            {OUT[o].label}
          </span>
        ))}
      </div>
    </Frame>
  );
}
