"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Jones and Bergen (2025), arXiv:2503.23674, abstract: share of three-party, five-minute
// games in which each system was judged to be the human.
const SYSTEMS = [
  { name: "GPT-4.5 (persona prompt)", human: 73 },
  { name: "LLaMa-3.1 (persona prompt)", human: 56 },
  { name: "ELIZA (1966)", human: 23 },
  { name: "GPT-4o (baseline)", human: 21 },
];

type Crit = "turing" | "chance";
const CRIT: Record<Crit, { label: string; explain: string; line: number }> = {
  turing: {
    label: "Turing's 1950 forecast",
    explain:
      "Turing guessed that an average interrogator would have no more than a 70% chance of right identification after five minutes. In a three-party game, right identification means picking the real human, so the machine needs to be judged human at least 30% of the time.",
    line: 30,
  },
  chance: {
    label: "As often as the real human",
    explain:
      "A stricter reading: the machine is picked as the human at least as often as the real human is, which in a three-party game means at least 50% of the time.",
    line: 50,
  },
};

const CLAIMS = [
  { text: "It imitated human text conversation well enough to fool these judges in five minutes.", shown: true },
  { text: "It did so when prompted to play a humanlike persona.", shown: true },
  { text: "It understands what it is saying.", shown: false },
  { text: "It is conscious.", shown: false },
  { text: "It would fool expert judges in a long conversation.", shown: false },
  { text: "It thinks, in the full sense Turing set aside as too vague.", shown: false },
];

const W = 560;
const PAD = { l: 190, r: 40, t: 18, b: 26 };
const ROW = 34;
const H = PAD.t + SYSTEMS.length * ROW + PAD.b;

export function TuringTestFraming() {
  const [crit, setCrit] = useState<Crit>("turing");
  const [view, setView] = useState<"human" | "correct">("human");
  const [verdicts, setVerdicts] = useState<(boolean | null)[]>(CLAIMS.map(() => null));
  const c = CRIT[crit];
  const x = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);
  const val = (h: number) => (view === "human" ? h : 100 - h);
  const line = view === "human" ? c.line : 100 - c.line;
  const passes = SYSTEMS.filter((s) => s.human >= c.line);

  return (
    <Frame
      title="Try it: what counts as passing the Turing test?"
      caption="Percentages from the abstract of Jones and Bergen (2025), a preprint from one research group. The pass line is a choice about how to frame the test, and changing it changes the verdict, not the data."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(CRIT) as Crit[]).map((k) => (
          <Pill key={k} active={crit === k} onClick={() => setCrit(k)}>
            Pass line: {CRIT[k].label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={view === "human"} onClick={() => setView("human")}>
          Show: judged to be the human
        </Pill>
        <Pill active={view === "correct"} onClick={() => setView("correct")}>
          Show: interrogator right
        </Pill>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${view === "human" ? "Percentage judged to be the human" : "Percentage of games where the interrogator picked correctly"}: ${SYSTEMS.map((s) => `${s.name} ${val(s.human)}%`).join(", ")}. Pass line at ${line}%. Systems passing: ${passes.map((s) => s.name).join(", ") || "none"}.`}
      >
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={x(g)} x2={x(g)} y1={PAD.t - 6} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(g)} y={H - 8} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}%
            </text>
          </g>
        ))}
        {SYSTEMS.map((s, i) => {
          const y = PAD.t + i * ROW;
          const pass = s.human >= c.line;
          const v = val(s.human);
          return (
            <g key={s.name}>
              <text x={PAD.l - 8} y={y + 16} textAnchor="end" fontSize="12" fill="currentColor">
                {s.name}
              </text>
              <rect x={x(0)} y={y + 3} width={x(v) - x(0)} height={20} rx={3} fill={pass ? C.a : C.soft} fillOpacity={pass ? 1 : 0.55} />
              <text x={x(v) + 6} y={y + 17} fontSize="12" fill="currentColor">
                {v}% {pass ? "· passes" : ""}
              </text>
            </g>
          );
        })}
        <line x1={x(line)} x2={x(line)} y1={PAD.t - 8} y2={H - PAD.b} stroke={C.b} strokeWidth="2" strokeDasharray="5 4" />
        <text x={x(line) + 4} y={PAD.t - 8} fontSize="11" fill={C.b}>
          {view === "human" ? `pass if ≥ ${line}%` : `pass if ≤ ${line}%`}
        </text>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {c.explain} Under this line, {passes.length} of 4 systems pass.
      </p>

      <h4 className="mt-5 text-sm font-semibold">Now: what does a pass actually show?</h4>
      <ul className="mt-2 space-y-2">
        {CLAIMS.map((cl, i) => (
          <li key={i} className="rounded-md border border-line p-2 text-sm">
            <p>{cl.text}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[true, false].map((b) => (
                <button
                  key={String(b)}
                  type="button"
                  aria-pressed={verdicts[i] === b}
                  onClick={() => setVerdicts((vs) => vs.map((v, j) => (j === i ? b : v)))}
                  className={`rounded-full border px-3 py-1 ${verdicts[i] === b ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {b ? "Shown by the result" : "Not shown"}
                </button>
              ))}
            </div>
            {verdicts[i] !== null && (
              <p className="mt-1" style={{ color: verdicts[i] === cl.shown ? C.good : C.bad }}>
                {verdicts[i] === cl.shown ? "Agreed." : "Look again."}{" "}
                <span className="text-muted">
                  {cl.shown
                    ? "This is what the test measures: imitation in this setting."
                    : "The test measures conversational behaviour in a short exchange. This claim goes beyond it."}
                </span>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Frame>
  );
}
