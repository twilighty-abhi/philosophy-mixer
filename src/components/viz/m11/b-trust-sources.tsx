"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Level = 0 | 1 | 2;
type Source = {
  label: string;
  claim: string;
  source: string;
  competence: Level;
  benevolence: Level;
  why: string;
  move: string;
};

// Invented scenarios written for this course. The two questions follow the two things
// Sperber and colleagues (2010) say a reliable informant needs: competence and benevolence.
const SOURCES: Source[] = [
  {
    label: "Pharmacist",
    claim: "\"Don't drink alcohol while you take this medicine.\"",
    source: "The pharmacist handing over your prescription.",
    competence: 2,
    benevolence: 2,
    why: "Trained, with the drug information in front of them, and nothing to gain by misleading you.",
    move: "Reasonable to trust by default.",
  },
  {
    label: "Supplement seller",
    claim: "\"This capsule sharpens your memory within a week.\"",
    source: "A website that sells the capsule.",
    competence: 1,
    benevolence: 0,
    why: "They may or may not know the research, and they profit if you believe them.",
    move: "Look for someone with no stake: an independent review or regulator.",
  },
  {
    label: "Friend with a statistic",
    claim: "\"Burglaries in our town have doubled this year.\"",
    source: "A friend who says he \"saw it somewhere online\".",
    competence: 0,
    benevolence: 2,
    why: "He means well, but he is passing on testimony he cannot trace. Good intentions do not supply knowledge.",
    move: "Ask where it came from, and find the original source.",
  },
  {
    label: "Science summary",
    claim: "\"Sea levels have risen over the last century.\"",
    source: "A summary report written by many independent researchers in the field.",
    competence: 2,
    benevolence: 2,
    why: "Specialists with access to the data, and many of them, checking each other.",
    move: "Reasonable to trust, while staying open to later revisions.",
  },
  {
    label: "Anonymous screenshot",
    claim: "\"Breaking: a famous singer has died.\"",
    source: "A screenshot posted by an account with no name and no history.",
    competence: 1,
    benevolence: 1,
    why: "You cannot tell who made it, what they know, or why they posted it.",
    move: "Hold off. See whether independent sources report the same thing.",
  },
  {
    label: "Rival's report",
    claim: "\"Our competitor's product is unsafe.\"",
    source: "A report paid for by a company that sells a rival product.",
    competence: 2,
    benevolence: 0,
    why: "They may know the product well, but they gain if you believe it.",
    move: "Do independent experts agree? Check before you accept or dismiss it.",
  },
];

const COMP = ["Unlikely to know", "Can't tell", "Likely to know"];
const BEN = ["Has a reason to mislead", "Can't tell", "No reason to mislead"];

export function TestimonyTrustSorter() {
  const [i, setI] = useState(0);
  const [comp, setComp] = useState<Record<number, Level>>({});
  const [ben, setBen] = useState<Record<number, Level>>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const s = SOURCES[i];
  const ready = comp[i] !== undefined && ben[i] !== undefined;

  const W = 320;
  const H = 240;
  const PAD = 44;
  const cell = (W - PAD - 10) / 3;
  const cellH = (H - 12 - PAD) / 3;
  const cx = (l: number) => PAD + cell * l + cell / 2;
  const cy = (l: number) => 12 + cellH * (2 - l) + cellH / 2;
  const done = SOURCES.map((_, k) => k).filter((k) => shown[k]);
  const matches = done.filter((k) => comp[k] === SOURCES[k].competence && ben[k] === SOURCES[k].benevolence).length;

  return (
    <Frame
      title="Try it: who do you trust, and why?"
      caption="Invented scenarios written for this course, not data. The two questions follow the two things Sperber and colleagues (2010) say a reliable informant needs: to know (competence) and to mean to tell you truly (benevolence). The course's reading is one sensible answer, not the only one."
    >
      <div className="flex flex-wrap gap-2">
        {SOURCES.map((src, k) => (
          <Pill key={src.label} active={i === k} onClick={() => setI(k)}>
            {k + 1}. {src.label}
            {shown[k] ? " ✓" : ""}
          </Pill>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3">
        <p className="font-medium">{s.claim}</p>
        <p className="mt-1 text-sm text-muted">Source: {s.source}</p>
      </div>
      <fieldset className="mt-3">
        <legend className="text-sm font-medium">Competence: does this source have the information?</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {COMP.map((t, l) => (
            <button
              key={t}
              type="button"
              aria-pressed={comp[i] === l}
              disabled={!!shown[i]}
              onClick={() => setComp((m) => ({ ...m, [i]: l as Level }))}
              className={`rounded-full border px-3 py-1 text-xs ${comp[i] === l ? "border-foreground bg-foreground text-background" : "border-line"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-3">
        <legend className="text-sm font-medium">Benevolence: does it mean to tell you the truth?</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {BEN.map((t, l) => (
            <button
              key={t}
              type="button"
              aria-pressed={ben[i] === l}
              disabled={!!shown[i]}
              onClick={() => setBen((m) => ({ ...m, [i]: l as Level }))}
              className={`rounded-full border px-3 py-1 text-xs ${ben[i] === l ? "border-foreground bg-foreground text-background" : "border-line"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!ready || !!shown[i]}
          onClick={() => setShown((m) => ({ ...m, [i]: true }))}
          className="rounded-lg border border-foreground px-4 py-2 text-sm disabled:opacity-40"
        >
          Compare with the course&apos;s reading
        </button>
        {!ready && <span className="text-sm text-muted">Answer both questions first.</span>}
      </div>
      {shown[i] && (
        <div className="mt-3 space-y-1 text-sm">
          <p>
            Course reading: <strong>{COMP[s.competence].toLowerCase()}</strong>, <strong>{BEN[s.benevolence].toLowerCase()}</strong>.{" "}
            <span className="text-muted">{s.why}</span>
          </p>
          <p>
            What to do: <span className="text-muted">{s.move}</span>
          </p>
        </div>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full max-w-md"
        role="img"
        aria-label={`Grid of competence against benevolence. ${done.length} of ${SOURCES.length} sources compared; your answers matched the course reading on both questions for ${matches}.`}
      >
        {[0, 1, 2].map((a) =>
          [0, 1, 2].map((b) => (
            <rect
              key={`${a}-${b}`}
              x={PAD + cell * a}
              y={12 + cellH * (2 - b)}
              width={cell}
              height={cellH}
              fill={a === 2 && b === 2 ? "color-mix(in oklab, #059669 14%, transparent)" : "none"}
              stroke={C.grid}
            />
          )),
        )}
        {["unlikely", "can't tell", "likely"].map((t, l) => (
          <text key={t} x={cx(l)} y={H - PAD + 16} textAnchor="middle" fontSize="10" fill={C.soft}>
            {t}
          </text>
        ))}
        <text x={PAD + (W - PAD - 10) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="currentColor">
          Competence: knows?
        </text>
        {["stake", "can't tell", "no stake"].map((t, l) => (
          <text key={t} x={PAD - 4} y={cy(l) + 3} textAnchor="end" fontSize="10" fill={C.soft}>
            {t}
          </text>
        ))}
        <text x={10} y={12 + (H - 12 - PAD) / 2} textAnchor="middle" fontSize="11" fill="currentColor" transform={`rotate(-90 10 ${12 + (H - 12 - PAD) / 2})`}>
          Benevolence
        </text>
        {done.map((k) => {
          const src = SOURCES[k];
          const off = ((k % 3) - 1) * 12;
          return (
            <g key={k}>
              <circle cx={cx(src.competence) + off} cy={cy(src.benevolence) - 6} r="5" fill={C.a} />
              <circle cx={cx(comp[k]) + off} cy={cy(ben[k]) + 8} r="5" fill="none" stroke={C.b} strokeWidth="2" />
              <text x={cx(src.competence) + off} y={cy(src.benevolence) - 14} textAnchor="middle" fontSize="8" fill={C.soft}>
                {k + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-sm text-muted">
        <span style={{ color: C.a }}>●</span> course reading · <span style={{ color: C.b }}>○</span> your answer · the shaded corner is where default trust is easiest to defend.
        {done.length > 0 && ` You matched on both questions for ${matches} of ${done.length}.`}
      </p>
    </Frame>
  );
}
