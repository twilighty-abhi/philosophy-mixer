"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const SCENES = [
  { id: "film", text: "Watching the scariest scene of a horror film" },
  { id: "party", text: "Walking into a surprise party thrown for them" },
  { id: "goal", text: "Seeing their team score a winner in the last second" },
  { id: "bang", text: "Hearing a loud bang in the street outside" },
];
const EMOTIONS = ["Fear", "Surprise", "Joy", "Anger", "Can't tell"];

function Face({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 160 160" className="h-36 w-36 shrink-0" role="img" aria-label={label}>
      <circle cx="80" cy="80" r="66" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M40 50 Q55 36 68 46" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M92 46 Q105 36 120 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="56" cy="68" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="104" cy="68" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="56" cy="68" r="3.5" fill="currentColor" />
      <circle cx="104" cy="68" r="3.5" fill="currentColor" />
      <ellipse cx="80" cy="112" rx="13" ry="17" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export function ContextFace() {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const done = SCENES.every((s) => picks[s.id]);
  const distinct = new Set(Object.values(picks)).size;

  return (
    <Frame
      title="One face, four situations"
      caption="A demonstration, not data. The drawn face is identical in every row. It illustrates the point made by Barrett and colleagues (2019): the same facial movement can go with different emotions, and the situation does much of the work when you read it."
    >
      <ul className="space-y-3">
        {SCENES.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-4 rounded-lg border border-line p-3">
            <Face label={`The same wide-eyed, open-mouthed face. Situation: ${s.text}.`} />
            <div className="min-w-48 flex-1">
              <p className="font-medium">{s.text}</p>
              <p className="text-sm text-muted">What is this person most likely feeling?</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {EMOTIONS.map((e) => (
                  <Pill key={e} active={picks[s.id] === e} onClick={() => setPicks((p) => ({ ...p, [s.id]: e }))}>
                    {e}
                  </Pill>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm" aria-live="polite">
        {done ? (
          <>
            You gave <strong style={{ color: distinct > 1 ? C.a : undefined }}>{distinct}</strong> different reading{distinct === 1 ? "" : "s"} to one identical face.{" "}
            {distinct > 1
              ? "The face did not change. Your reading came from the situation."
              : "You read the face the same way every time. Try picturing each situation fresh: does the face still say the same thing?"}
          </>
        ) : (
          <span className="text-muted">Pick a reading for every situation to see the result.</span>
        )}
      </p>
    </Frame>
  );
}
