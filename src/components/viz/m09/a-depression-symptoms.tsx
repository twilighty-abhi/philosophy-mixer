"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// How the DSM-5 symptom-count rule for a major depressive episode is built: at least five of
// nine symptoms, at least one of them depressed mood or loss of interest or pleasure. The two
// fictional people show how differently the rule can be met. This explains the rule; it is not
// a test and cannot tell anyone whether they have depression.

const SYMPTOMS = [
  { id: "mood", label: "Depressed mood", core: true },
  { id: "anhedonia", label: "Loss of interest or pleasure", core: true },
  { id: "appetite", label: "Appetite or weight change", core: false },
  { id: "sleep", label: "Sleep change", core: false },
  { id: "movement", label: "Slowed or agitated movement", core: false },
  { id: "fatigue", label: "Fatigue or loss of energy", core: false },
  { id: "worth", label: "Worthlessness or guilt", core: false },
  { id: "concentration", label: "Poor concentration", core: false },
  { id: "death", label: "Thoughts of death", core: false },
];

type Who = "a" | "b";

// Fictional profiles. Where both have a symptom, the detail can point in opposite directions.
const PEOPLE: Record<Who, { name: string; has: string[]; detail: Record<string, string> }> = {
  a: {
    name: "Person A",
    has: ["mood", "appetite", "sleep", "fatigue", "worth"],
    detail: { appetite: "eats less, lost weight", sleep: "wakes early, can't sleep" },
  },
  b: {
    name: "Person B",
    has: ["anhedonia", "appetite", "sleep", "movement", "concentration"],
    detail: { appetite: "eats more, gained weight", sleep: "sleeps 12 hours a day" },
  },
};

const W = 640;
const ROW = 30;
const H = SYMPTOMS.length * ROW + 34;
const LX = 230;
const COLA = 330;
const COLB = 500;

export function DepressionSymptoms() {
  const [mode, setMode] = useState<"compare" | "build">("compare");
  const [picked, setPicked] = useState<string[]>(["mood", "sleep", "fatigue"]);

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const count = picked.length;
  const hasCore = picked.some((id) => SYMPTOMS.find((s) => s.id === id)?.core);
  const meets = count >= 5 && hasCore;

  const shared = PEOPLE.a.has.filter((id) => PEOPLE.b.has.includes(id));

  return (
    <Frame
      title="One label, different people: the nine symptoms of a depressive episode"
      caption="This shows how the DSM-5 counting rule is built. It is not a test: a diagnosis also needs the symptoms to last at least two weeks, to cause real distress or impairment, and not to be better explained by substances or a medical condition. Only a qualified clinician can make that judgement. Persons A and B are fictional."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "compare"} onClick={() => setMode("compare")}>
          Compare two people
        </Pill>
        <Pill active={mode === "build"} onClick={() => setMode("build")}>
          Try the counting rule
        </Pill>
      </div>

      {mode === "compare" ? (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-3 w-full"
            role="img"
            aria-label={`Person A has ${PEOPLE.a.has.length} symptoms and Person B has ${PEOPLE.b.has.length}. Both meet the counting rule. They share ${shared.length} symptom categories, appetite and sleep, but in opposite directions.`}
          >
            <text x={COLA} y={18} textAnchor="middle" fontSize="12" fontWeight="600" fill={C.a}>
              Person A
            </text>
            <text x={COLB} y={18} textAnchor="middle" fontSize="12" fontWeight="600" fill={C.b}>
              Person B
            </text>
            {SYMPTOMS.map((s, i) => {
              const y = 34 + i * ROW;
              const a = PEOPLE.a.has.includes(s.id);
              const b = PEOPLE.b.has.includes(s.id);
              return (
                <g key={s.id}>
                  <line x1={0} x2={W} y1={y + ROW - 4} y2={y + ROW - 4} stroke={C.grid} />
                  <text x={LX} y={y + 15} textAnchor="end" fontSize="12" fontWeight={s.core ? 700 : 400} fill="currentColor">
                    {s.label}
                    {s.core ? " *" : ""}
                  </text>
                  {a && <rect x={COLA - 70} y={y + 2} width={140} height={20} rx={10} fill={C.a} opacity={0.85} />}
                  {a && (
                    <text x={COLA} y={y + 16} textAnchor="middle" fontSize="10" fill="#fff">
                      {PEOPLE.a.detail[s.id] ?? "yes"}
                    </text>
                  )}
                  {b && <rect x={COLB - 70} y={y + 2} width={140} height={20} rx={10} fill={C.b} opacity={0.85} />}
                  {b && (
                    <text x={COLB} y={y + 16} textAnchor="middle" fontSize="10" fill="#fff">
                      {PEOPLE.b.detail[s.id] ?? "yes"}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-sm">
            Both have five symptoms including a starred core symptom, so both meet the counting rule. They share only {shared.length} of the nine categories, and in both
            of those their experience is the opposite of each other.
          </p>
        </>
      ) : (
        <>
          <p className="mt-3 text-sm text-muted">Pick symptoms for a fictional person. Starred symptoms are the core ones: at least one is required.</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {SYMPTOMS.map((s) => {
              const on = picked.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(s.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-sm ${on ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                >
                  {s.label}
                  {s.core ? " *" : ""}
                </button>
              );
            })}
          </div>
          <svg viewBox="0 0 640 40" className="mt-3 w-full" role="img" aria-label={`${count} of 9 symptoms chosen, ${hasCore ? "including" : "without"} a core symptom. Counting rule ${meets ? "met" : "not met"}.`}>
            {SYMPTOMS.map((_, i) => (
              <rect key={i} x={i * 70 + 5} y={8} width={60} height={24} rx={6} fill={i < count ? (meets ? C.good : C.b) : "none"} stroke={i === 4 ? "currentColor" : C.grid} strokeWidth={i === 4 ? 2 : 1} />
            ))}
            <text x={4 * 70 + 35} y={25} textAnchor="middle" fontSize="11" fill={count > 4 ? "#fff" : C.soft}>
              5th
            </text>
          </svg>
          <p className="mt-2 text-sm" aria-live="polite">
            <strong className="tabular-nums">{count} of 9</strong> chosen, {hasCore ? "including" : "with no"} core symptom.{" "}
            {meets
              ? "The counting rule is met. That is only the first of several requirements."
              : count >= 5
                ? "Enough symptoms, but the rule also needs depressed mood or loss of interest or pleasure."
                : `The rule needs at least ${5 - count} more.`}
          </p>
        </>
      )}
    </Frame>
  );
}
