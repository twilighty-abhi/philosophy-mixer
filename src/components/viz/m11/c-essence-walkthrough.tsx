"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

const KNIFE = [
  { head: "1. The idea comes first", text: "Someone has the concept of a paper-knife: a tool designed for cutting paper." },
  { head: "2. Then it is made", text: "The knife is produced to match that concept." },
  { head: "3. Its purpose was settled in advance", text: "Its essence, what it is for, came before its existence." },
];

const HUMAN = [
  { head: "1. You exist first", text: "On Sartre's view there is no designer, and no human nature that hands you a purpose in advance." },
  { head: "2. Then you act", text: "You choose, commit, refuse, try. Not choosing is also a choice." },
  { head: "3. Your essence is made by what you do", text: "What you are is the sum of what you have done so far, and it stays open while you live." },
];

const ACTIONS = [
  { id: "promise", text: "Keep a promise that has become inconvenient", trait: "keeps their word" },
  { id: "quit", text: "Leave a secure job to study music", trait: "takes risks for what they care about" },
  { id: "silent", text: "Stay silent when a colleague is treated unfairly", trait: "stays out of others' trouble" },
  { id: "care", text: "Spend weekends caring for a sick parent", trait: "puts family first" },
  { id: "lie", text: "Tell a lie to avoid an awkward conversation", trait: "avoids conflict, even at the cost of honesty" },
  { id: "learn", text: "Start learning a language at 50", trait: "keeps beginning new things" },
];

const W = 600;
const H = 180;

export function EssenceWalkthrough() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const traits = ACTIONS.filter((a) => picked.includes(a.id)).map((a) => a.trait);

  const box = (x: number, y: number, s: { head: string; text: string }, on: boolean, colour: string) => (
    <g opacity={on ? 1 : 0.25}>
      <rect x={x} y={y} width={180} height={150} rx={10} fill="none" stroke={on ? colour : C.soft} strokeWidth={on ? 2.5 : 1.5} />
      <foreignObject x={x + 8} y={y + 8} width={164} height={134}>
        <p style={{ fontSize: 12, fontWeight: 600, margin: 0 }}>{s.head}</p>
        <p style={{ fontSize: 11.5, lineHeight: 1.35, margin: "6px 0 0" }}>{s.text}</p>
      </foreignObject>
    </g>
  );

  return (
    <Frame
      title="Existence precedes essence: a paper-knife and a person"
      caption="Sartre's own contrast from Existentialism Is a Humanism, laid out step by step. The second part is a toy: real lives are made of far more choices, and Beauvoir would add that situations limit which choices are open."
    >
      <p className="text-sm font-semibold" style={{ color: C.b }}>
        A paper-knife: essence before existence
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Paper-knife, step ${Math.min(step, 3)} of 3: ${step === 0 ? "not started" : KNIFE[Math.min(step, 3) - 1].head}.`}>
        {KNIFE.map((s, i) => box(10 + i * 200, 15, s, step > i, C.b))}
      </svg>
      <p className="mt-2 text-sm font-semibold" style={{ color: C.a }}>
        A person: existence before essence
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Person, step ${Math.max(0, step - 3)} of 3: ${HUMAN[step - 4]?.head ?? "not started"}.`}>
        {HUMAN.map((s, i) => box(10 + i * 200, 15, s, step > i + 3, C.a))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-40"
          disabled={step >= 6}
          onClick={() => setStep((s) => Math.min(6, s + 1))}
        >
          Next step
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep(0)}>
          Start again
        </button>
        <span className="text-muted" aria-live="polite">
          Step {step} of 6
        </span>
      </div>
      {step >= 6 && (
        <div className="mt-4 rounded-lg border border-line p-3 text-sm">
          <p className="font-semibold">Now make someone. Pick the things this person has done.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {ACTIONS.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-pressed={picked.includes(a.id)}
                onClick={() => toggle(a.id)}
                className={`rounded-full border px-3 py-1 ${picked.includes(a.id) ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
              >
                {a.text}
              </button>
            ))}
          </div>
          <p className="mt-3" aria-live="polite">
            {traits.length === 0
              ? "No actions yet, so on Sartre's view there is nothing yet to say about what this person is."
              : `So far, this is someone who ${traits.join("; who ")}. That description came from the actions, not before them, and the next choice can change it.`}
          </p>
        </div>
      )}
    </Frame>
  );
}
