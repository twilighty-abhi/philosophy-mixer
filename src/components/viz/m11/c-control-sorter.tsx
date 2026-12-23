"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Bin = "up" | "partly" | "not";

// Epictetus (Enchiridion 1) sorts only two ways: up to us, or not. "Partly" is the
// modern middle ground; the Stoic move is to split a "partly" item into its two parts.
const ITEMS: { id: string; text: string; epictetus: "up" | "not"; reading: string; act: string }[] = [
  {
    id: "effort",
    text: "How much effort I put into revising",
    epictetus: "up",
    reading: "Up to us. Effort is a choice, and choices are what Epictetus puts on the inside of the line.",
    act: "All of it. This is where the Stoic says your attention belongs.",
  },
  {
    id: "exam",
    text: "My exam result",
    epictetus: "not",
    reading: "Not up to us. The result also depends on the questions, the marker and luck. Most people today would call it partly up to them, which is fair.",
    act: "Split it: the preparation is yours, the mark is not. Put your worth in the first.",
  },
  {
    id: "boss",
    text: "My boss's mood this morning",
    epictetus: "not",
    reading: "Not up to us. Other people's actions and states sit on the outside of the line.",
    act: "How you read the mood, and how you reply, are still yours.",
  },
  {
    id: "reply",
    text: "The reply I write to a rude email",
    epictetus: "up",
    reading: "Up to us. The email is not, but the reply is a choice.",
    act: "Whether to reply now, later, or not at all.",
  },
  {
    id: "reputation",
    text: "What people say about me",
    epictetus: "not",
    reading: "Not up to us. Reputation is one of Epictetus's own examples of things outside our power.",
    act: "Acting well. Whether others notice is not yours to settle.",
  },
  {
    id: "health",
    text: "Whether I catch the flu this winter",
    epictetus: "not",
    reading: "Not up to us. Epictetus puts the body on the outside of the line.",
    act: "Sleep, hand-washing and a vaccine are choices. The outcome still is not.",
  },
  {
    id: "insult",
    text: "Whether I decide an insult is a disaster",
    epictetus: "up",
    reading: "Up to us. This is the heart of the Stoic view: the judgement about the insult is ours, even if the insult is not.",
    act: "You can question the judgement before you act on it.",
  },
];

const BINS: { id: Bin; label: string }[] = [
  { id: "up", label: "Up to me" },
  { id: "partly", label: "Partly up to me" },
  { id: "not", label: "Not up to me" },
];

export function ControlSorter() {
  const [answers, setAnswers] = useState<Record<string, Bin>>({});
  const done = Object.keys(answers).length;
  const partly = Object.values(answers).filter((a) => a === "partly").length;

  return (
    <Frame
      title="Try it: what is up to you?"
      caption="A thinking exercise, not a test with one right answer. Epictetus sorted things only two ways. The middle bin is a modern addition; the Stoic habit is to split a 'partly' item into the part that is your choice and the part that is not."
    >
      <ol className="space-y-3">
        {ITEMS.map((it, n) => {
          const a = answers[it.id];
          return (
            <li key={it.id} className="rounded-lg border border-line p-3 text-sm">
              <p>
                <span className="text-muted">{n + 1}.</span> {it.text}
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Sort: ${it.text}`}>
                {BINS.map((b) => (
                  <Pill key={b.id} active={a === b.id} onClick={() => setAnswers({ ...answers, [it.id]: b.id })}>
                    {b.label}
                  </Pill>
                ))}
              </div>
              {a && (
                <div className="mt-2 space-y-1" aria-live="polite">
                  <p>
                    <strong style={{ color: a === it.epictetus ? C.good : a === "partly" ? C.b : C.bad }}>
                      {a === it.epictetus ? "Epictetus agrees." : a === "partly" ? "A modern answer." : "Epictetus would disagree."}
                    </strong>{" "}
                    {it.reading}
                  </p>
                  <p className="text-muted">
                    <span className="font-semibold">What could you still act on?</span> {it.act}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>
          {done < ITEMS.length
            ? `${done} of ${ITEMS.length} sorted.`
            : partly > 0
              ? `You used the middle bin ${partly} time${partly === 1 ? "" : "s"}. For each one, try naming the part that is a choice.`
              : "You sorted everything two ways, as Epictetus did."}
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setAnswers({})}>
          Start again
        </button>
      </div>
    </Frame>
  );
}
