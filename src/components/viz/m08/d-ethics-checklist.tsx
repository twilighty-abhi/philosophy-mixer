"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The five teaching questions from the lesson, applied to four cases. The learner's own answers
// place each case on a line from persuasion to manipulation. There are no "correct" placements:
// these are heuristics, and thoughtful people disagree on some cases.
type Answer = "yes" | "no" | "unsure";

const QUESTIONS: { key: string; label: string; q: string; concernIf: "yes" | "no" }[] = [
  { key: "transparency", label: "Transparency", q: "Would it still work if the person knew exactly what was being done?", concernIf: "no" },
  { key: "reasons", label: "Reasons", q: "Does it give reasons the person can evaluate, rather than exploiting a bias?", concernIf: "no" },
  { key: "vulnerability", label: "Vulnerability", q: "Does it target a weakness such as fear, loneliness, fatigue or a cognitive limit?", concernIf: "yes" },
  { key: "consent", label: "Consent", q: "Would the person agree to it if they understood it?", concernIf: "no" },
  { key: "benefit", label: "Benefit and harm", q: "Does it mainly serve the person being influenced, with little risk of harm to them?", concernIf: "no" },
];

const CASES: { key: string; label: string; text: string; weigh: string }[] = [
  {
    key: "warning",
    label: "Graphic health warning",
    text: "A cigarette packet carries a large, upsetting photograph of smoking-related disease.",
    weigh: "It is open about what it is doing and aims at the viewer's own health, but it works partly through fear rather than reasons. Whether emotional appeals like this count as manipulation is exactly where philosophers disagree.",
  },
  {
    key: "default",
    label: "Organ-donation default",
    text: "A form registers everyone as an organ donor unless they tick a box to opt out.",
    weigh: "A classic nudge: freedom to choose is kept. Ask the publicity question: would it still work if everyone knew? Note too that how much defaults like this raise donation is listed as disputed in this course's replication records.",
  },
  {
    key: "political",
    label: "Personalised political advert",
    text: "A campaign uses private data about a person's worries to show them a tailored advert they cannot see is targeted.",
    weigh: "Compare it with Susser, Roessler and Nissenbaum's definition of online manipulation: covert influence, using technology, that targets and exploits decision-making vulnerabilities. The hidden targeting is the key feature.",
  },
  {
    key: "timer",
    label: "Fake countdown timer",
    text: "A shop shows \"Only 2 left! Offer ends in 09:59\" when stock is plentiful and the timer resets.",
    weigh: "It relies on false information and time pressure, and would stop working the moment shoppers knew the truth. This is one of the dark patterns from earlier in the module.",
  },
];

const W = 640;
const H = 110;

export function InfluenceEthicsChecklist() {
  const [caseKey, setCaseKey] = useState(CASES[0].key);
  const [answers, setAnswers] = useState<Record<string, Record<string, Answer>>>({});
  const c = CASES.find((x) => x.key === caseKey)!;
  const mine = answers[caseKey] ?? {};
  const answered = QUESTIONS.filter((q) => mine[q.key]).length;
  const concern = QUESTIONS.reduce((s, q) => s + (mine[q.key] === q.concernIf ? 1 : mine[q.key] === "unsure" ? 0.5 : 0), 0);

  const setAnswer = (qk: string, a: Answer) => setAnswers((all) => ({ ...all, [caseKey]: { ...(all[caseKey] ?? {}), [qk]: a } }));

  const x = (v: number) => 40 + (v / QUESTIONS.length) * (W - 80);
  const placed = CASES.filter((k) => QUESTIONS.every((q) => answers[k.key]?.[q.key])).map((k) => ({
    ...k,
    score: QUESTIONS.reduce(
      (s, q) => s + (answers[k.key][q.key] === q.concernIf ? 1 : answers[k.key][q.key] === "unsure" ? 0.5 : 0),
      0,
    ),
  }));

  return (
    <Frame
      title="Persuasion or manipulation? Run the five questions"
      caption="A teaching tool, not a verdict. The five questions are heuristics drawn from philosophical accounts of manipulation and from research-ethics principles. Your own answers place each case; thoughtful people place some of these cases differently."
    >
      <div className="flex flex-wrap gap-2">
        {CASES.map((k) => (
          <Pill key={k.key} active={caseKey === k.key} onClick={() => setCaseKey(k.key)}>
            {k.label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 text-sm">{c.text}</p>
      <div className="mt-3 space-y-3">
        {QUESTIONS.map((q) => (
          <div key={q.key} className="text-sm">
            <p>
              <span className="font-semibold">{q.label}.</span> {q.q}
            </p>
            <div className="mt-1 flex gap-2">
              {(["yes", "no", "unsure"] as Answer[]).map((a) => (
                <Pill key={a} active={mine[q.key] === a} onClick={() => setAnswer(q.key, a)}>
                  {a === "yes" ? "Yes" : a === "no" ? "No" : "Unsure"}
                </Pill>
              ))}
            </div>
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={
          placed.length
            ? `Your placements on a line from persuasion to manipulation: ${placed.map((p) => `${p.label}, ${p.score} of 5 concerns`).join("; ")}.`
            : "A line from persuasion to manipulation. Answer all five questions for a case to place it."
        }
      >
        <line x1={x(0)} x2={x(QUESTIONS.length)} y1="50" y2="50" stroke={C.soft} strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((v) => (
          <line key={v} x1={x(v)} x2={x(v)} y1="45" y2="55" stroke={C.soft} />
        ))}
        <text x={x(0)} y="80" fontSize="12" fill={C.soft}>
          closer to rational persuasion
        </text>
        <text x={x(QUESTIONS.length)} y="80" textAnchor="end" fontSize="12" fill={C.soft}>
          closer to manipulation
        </text>
        {placed.map((p, i) => (
          <g key={p.key}>
            <circle cx={x(p.score)} cy="50" r="8" fill={p.key === caseKey ? C.bad : C.a} />
            <text x={x(p.score)} y={30 - (i % 2) * 14} textAnchor="middle" fontSize="11" fill="currentColor">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-2 text-sm">
        {answered < QUESTIONS.length ? (
          <span className="text-muted">
            Answered {answered} of {QUESTIONS.length} for this case. Concerns so far: {concern}.
          </span>
        ) : (
          <>
            You raised <strong>{concern}</strong> of 5 concerns. <span className="text-muted">Points to weigh: {c.weigh}</span>
          </>
        )}
      </p>
    </Frame>
  );
}
