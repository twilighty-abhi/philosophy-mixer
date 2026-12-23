"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const GREEN = "#16a34a";
const BLUE = "#2563eb";

const STEPS = [
  "Maxi puts his chocolate in the green cupboard.",
  "Maxi goes out to play. He cannot see the kitchen.",
  "While he is away, his mother moves the chocolate to the blue cupboard.",
  "Maxi comes back, hungry for his chocolate.",
];

type Age = 3 | 4 | 5;
const AGES: Record<Age, string> = {
  3: "A typical three-year-old says blue, where the chocolate really is. She answers from what she knows, not from what Maxi believes.",
  4: "Around four is the transition. Most four-year-olds now say green: Maxi will look where he wrongly believes it is.",
  5: "A typical five-year-old passes: Maxi will look in the green cupboard, because he did not see it moved.",
};

function Person({ x, label, colour }: { x: number; label: string; colour: string }) {
  return (
    <g>
      <circle cx={x} cy={92} r={13} fill="none" stroke={colour} strokeWidth="2.5" />
      <line x1={x} x2={x} y1={105} y2={150} stroke={colour} strokeWidth="2.5" />
      <line x1={x - 16} x2={x + 16} y1={120} y2={120} stroke={colour} strokeWidth="2.5" />
      <line x1={x} x2={x - 12} y1={150} y2={175} stroke={colour} strokeWidth="2.5" />
      <line x1={x} x2={x + 12} y1={150} y2={175} stroke={colour} strokeWidth="2.5" />
      <text x={x} y={196} textAnchor="middle" fontSize="12" fill={C.soft}>
        {label}
      </text>
    </g>
  );
}

export function FalseBeliefMaxi() {
  const [step, setStep] = useState(0);
  const [guess, setGuess] = useState<"green" | "blue" | null>(null);
  const [age, setAge] = useState<Age | null>(null);
  const choc = step >= 2 ? "blue" : "green";
  const maxiIn = step === 0 || step >= 3;
  const mumIn = step === 2;
  const asking = step === 3;

  const cupboard = (x: number, colour: string, name: string, has: boolean) => (
    <g>
      <rect x={x} y={70} width={110} height={110} rx="6" fill="none" stroke={colour} strokeWidth="3" />
      <line x1={x + 55} x2={x + 55} y1={70} y2={180} stroke={colour} strokeWidth="1.5" />
      <text x={x + 55} y={198} textAnchor="middle" fontSize="12" fill={C.soft}>
        {name} cupboard
      </text>
      {has && <rect x={x + 33} y={130} width={44} height={22} rx="3" fill="#7c4a1e" />}
    </g>
  );

  return (
    <Frame
      title="Step through it: the false-belief task"
      caption="A version of the chocolate story used by Wimmer and Perner (1983). The age descriptions follow the research summarised in this lesson; they describe typical children, not every child."
    >
      <svg
        viewBox="0 0 640 210"
        className="w-full"
        role="img"
        aria-label={`Scene ${step + 1} of 4: ${STEPS[step]} The chocolate is in the ${choc} cupboard. Maxi is ${maxiIn ? "in the room" : "outside"}.`}
      >
        {cupboard(250, GREEN, "green", choc === "green")}
        {cupboard(400, BLUE, "blue", choc === "blue")}
        {maxiIn ? <Person x={130} label="Maxi" colour={C.a} /> : (
          <g>
            <rect x={20} y={70} width={110} height={110} rx="6" fill="none" stroke={C.soft} strokeDasharray="5 4" />
            <text x={75} y={130} textAnchor="middle" fontSize="12" fill={C.soft}>
              Maxi is outside
            </text>
          </g>
        )}
        {mumIn && <Person x={575} label="Mother" colour={C.b} />}
        {asking && (
          <g>
            <path d="M 150 72 q 30 -40 70 -40" fill="none" stroke={C.a} strokeWidth="1.5" />
            <rect x={185} y={8} width={260} height={30} rx="8" fill="none" stroke={C.a} />
            <text x={315} y={28} textAnchor="middle" fontSize="13" fill="currentColor">
              Where will Maxi look first?
            </text>
          </g>
        )}
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        <strong>Scene {step + 1}.</strong> {STEPS[step]}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <button type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="rounded-lg border border-line px-3 py-1.5 disabled:opacity-40">
          Back
        </button>
        <button type="button" disabled={step === 3} onClick={() => setStep((s) => s + 1)} className="rounded-lg border border-line px-3 py-1.5 disabled:opacity-40">
          Next scene
        </button>
      </div>
      {asking && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm">
          <p className="font-medium">Your answer: where will Maxi look first?</p>
          <div className="mt-2 flex gap-2">
            <Pill active={guess === "green"} onClick={() => setGuess("green")}>
              Green cupboard
            </Pill>
            <Pill active={guess === "blue"} onClick={() => setGuess("blue")}>
              Blue cupboard
            </Pill>
          </div>
          {guess && (
            <p className="mt-2" aria-live="polite">
              <span style={{ color: guess === "green" ? C.good : C.bad }}>{guess === "green" ? "Right. " : "Not quite. "}</span>
              Maxi did not see the move, so he still believes it is in the green cupboard. To answer, you had to set aside what you know and reason from what he believes: a <strong>false belief</strong>.
            </p>
          )}
          {guess && (
            <>
              <p className="mt-3 font-medium">What do children of different ages usually say?</p>
              <div className="mt-2 flex gap-2">
                {([3, 4, 5] as Age[]).map((a) => (
                  <Pill key={a} active={age === a} onClick={() => setAge(a)}>
                    Age {a}
                  </Pill>
                ))}
              </div>
              {age && (
                <p className="mt-2 text-muted" aria-live="polite">
                  {AGES[age]}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </Frame>
  );
}
