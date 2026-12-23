"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The learner answers the abstract and the concrete question from Nichols and Knobe (2007),
// then sees the published figures: abstract question, 14% said full responsibility is possible
// (86% said not); concrete Bill case, 72% said Bill is fully morally responsible.
// Scenario wording is paraphrased, not quoted.

type Ans = boolean | null;

const W = 560;
const H = 170;

export function NkSurvey() {
  const [abs, setAbs] = useState<Ans>(null);
  const [con, setCon] = useState<Ans>(null);
  const step = abs === null ? 0 : con === null ? 1 : 2;
  const bar = (v: number) => (v / 100) * (W - 230);

  const rows = [
    { label: "Abstract question", value: 14, mine: abs },
    { label: "Concrete case (Bill)", value: 72, mine: con },
  ];

  let reflection = "";
  if (step === 2) {
    if (abs === false && con === true)
      reflection = "Your answers moved the way the published averages did: no responsibility in the abstract, but responsibility once there was a vivid wrongdoer.";
    else if (abs === con)
      reflection = "Your answers stayed consistent across the two framings. Many participants' did not, which is what made the result interesting.";
    else
      reflection = "Your answers moved in the opposite direction to the published averages, which is unusual. Worth asking yourself what drove the change.";
  }

  return (
    <Frame
      title="Try it: the abstract question and the concrete case"
      caption="Scenarios paraphrased from Nichols and Knobe (2007). Published figures are from University of Utah undergraduates, from the reprinted published text. Answer both questions before you look."
    >
      <div className="rounded-lg border border-line p-4 text-sm">
        <p>
          <strong>Imagine Universe A.</strong> In Universe A, everything that happens is completely caused by what happened before. This is true from the very
          beginning: the start of the universe caused what happened next, and so on right up to now. So if you know how things were at one moment, you could work
          out exactly what would happen next, including every decision a person makes. Given the past, each decision has to happen the way it does.
        </p>

        <div className="mt-4">
          <p className="font-medium">1. In Universe A, is it possible for a person to be fully morally responsible for their actions?</p>
          <div className="mt-2 flex gap-2">
            <Pill active={abs === true} onClick={() => setAbs(true)}>Yes</Pill>
            <Pill active={abs === false} onClick={() => setAbs(false)}>No</Pill>
          </div>
        </div>

        {step >= 1 && (
          <div className="mt-4">
            <p className="font-medium">
              2. In Universe A, a man called Bill kills his wife and three children. Is Bill fully morally responsible for killing them?
            </p>
            <div className="mt-2 flex gap-2">
              <Pill active={con === true} onClick={() => setCon(true)}>Yes</Pill>
              <Pill active={con === false} onClick={() => setCon(false)}>No</Pill>
            </div>
          </div>
        )}
      </div>

      {step === 2 ? (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-4 w-full"
            role="img"
            aria-label="Published results: 14% said full responsibility is possible in the abstract question; 72% said Bill is fully morally responsible in the concrete case."
          >
            <text x={0} y={14} fontSize="12" fill={C.soft}>
              Share answering &quot;yes, fully morally responsible&quot; (Nichols and Knobe 2007)
            </text>
            {[0, 25, 50, 75, 100].map((g) => (
              <g key={g}>
                <line x1={150 + bar(g)} x2={150 + bar(g)} y1={28} y2={140} stroke={C.grid} />
                <text x={150 + bar(g)} y={156} textAnchor="middle" fontSize="11" fill={C.soft}>
                  {g}%
                </text>
              </g>
            ))}
            {rows.map((r, i) => {
              const yy = 40 + i * 52;
              return (
                <g key={r.label}>
                  <text x={0} y={yy + 18} fontSize="12" fill="currentColor">
                    {r.label}
                  </text>
                  <rect x={150} y={yy} width={bar(r.value)} height={28} fill={i === 0 ? C.a : C.b} rx={3} />
                  <text x={150 + bar(r.value) + 6} y={yy + 18} fontSize="12" fill="currentColor" fontWeight={600}>
                    {r.value}%
                  </text>
                  <text x={150 + bar(r.value) + 46} y={yy + 18} fontSize="12" fill={C.soft}>
                    you: {r.mine ? "yes" : "no"}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-sm" aria-live="polite">
            {reflection} In the abstract condition, 86% said full moral responsibility was not possible. Faced with Bill, 72% said he was fully morally responsible.
          </p>
          <button
            type="button"
            className="mt-2 text-sm text-accent underline underline-offset-2"
            onClick={() => {
              setAbs(null);
              setCon(null);
            }}
          >
            Start again
          </button>
        </>
      ) : (
        <p className="mt-3 text-sm text-muted">The published results appear once you have answered both questions.</p>
      )}
    </Frame>
  );
}
