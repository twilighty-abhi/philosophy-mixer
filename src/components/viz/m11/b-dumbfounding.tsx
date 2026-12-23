"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Challenge sequence written for this course from the details of the vignette as described in the research brief
// (adult siblings, once, contraception, kept secret, no one hurt). Not the original study's procedure.
const REASONS = [
  { reason: "A child could be born with health problems.", reply: "They used contraception. No child will be born." },
  { reason: "It will damage their relationship or hurt them emotionally.", reply: "The story says no one is hurt." },
  { reason: "Their family or friends will be upset.", reply: "They keep it secret. No one else ever knows." },
  { reason: "It could become a habit that leads to harm later.", reply: "It happens once, and never again." },
];

const SCALE = ["Not wrong", "A little wrong", "Quite wrong", "Very wrong"];

export function MoralDumbfounding() {
  const [first, setFirst] = useState<number | null>(null);
  const [tried, setTried] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const [reasonLeft, setReasonLeft] = useState<boolean | null>(null);
  const done = last !== null && reasonLeft !== null;

  const W = 320;
  const H = 70;
  const x = (v: number) => 20 + (v / 3) * (W - 40);

  return (
    <Frame
      title="Try it: does your reason survive the challenges?"
      caption="An exercise written for this course from the details of the classic vignette, not the original study procedure. There is no right answer: the point is to watch how your judgement and your reasons relate."
    >
      <p className="rounded-lg border border-line p-3 text-sm">
        Two adult siblings decide, once, to have sex. They use contraception, they keep it secret, and no one is hurt.
      </p>
      <fieldset className="mt-3">
        <legend className="text-sm font-medium">1. How wrong was what they did?</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {SCALE.map((s, i) => (
            <button
              key={s}
              type="button"
              aria-pressed={first === i}
              disabled={tried.length > 0}
              onClick={() => setFirst(i)}
              className={`rounded-full border px-3 py-1 text-xs ${first === i ? "border-foreground bg-foreground text-background" : "border-line"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      {first !== null && (
        <fieldset className="mt-3">
          <legend className="text-sm font-medium">2. Pick a reason it is wrong, and see the reply. Try as many as you like.</legend>
          <ul className="mt-1 space-y-2">
            {REASONS.map((r, i) => (
              <li key={r.reason} className="text-sm">
                <button
                  type="button"
                  aria-pressed={tried.includes(i)}
                  onClick={() => setTried((t) => (t.includes(i) ? t : [...t, i]))}
                  className={`rounded-lg border px-3 py-1 text-left ${tried.includes(i) ? "border-foreground" : "border-line"}`}
                >
                  {r.reason}
                </button>
                {tried.includes(i) && <p className="mt-1 pl-3 text-muted">Reply: {r.reply}</p>}
              </li>
            ))}
          </ul>
        </fieldset>
      )}
      {tried.length > 0 && (
        <fieldset className="mt-3">
          <legend className="text-sm font-medium">3. Now: how wrong was it?</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {SCALE.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-pressed={last === i}
                onClick={() => setLast(i)}
                className={`rounded-full border px-3 py-1 text-xs ${last === i ? "border-foreground bg-foreground text-background" : "border-line"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm font-medium">And do you still have a reason you could defend?</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={reasonLeft === v}
                onClick={() => setReasonLeft(v)}
                className={`rounded-full border px-3 py-1 text-xs ${reasonLeft === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
              >
                {v ? "Yes, I have a reason" : "No, I just feel it is wrong"}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      {done && first !== null && last !== null && (
        <>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full max-w-md" role="img" aria-label={`Your rating before the challenges: ${SCALE[first]}. After ${tried.length} challenges: ${SCALE[last]}.`}>
            <line x1={x(0)} x2={x(3)} y1={30} y2={30} stroke={C.grid} strokeWidth="6" strokeLinecap="round" />
            {SCALE.map((s, i) => (
              <text key={s} x={x(i)} y={58} textAnchor="middle" fontSize="9" fill={C.soft}>
                {s}
              </text>
            ))}
            <circle cx={x(first)} cy={30} r="8" fill="none" stroke={C.b} strokeWidth="3" />
            <circle cx={x(last)} cy={30} r="5" fill={C.a} />
            <text x={x(first)} y={14} textAnchor="middle" fontSize="9" fill={C.b}>
              before
            </text>
            <text x={x(last)} y={first === last ? 46 : 14} textAnchor="middle" fontSize="9" fill={C.a}>
              after
            </text>
          </svg>
          <p className="mt-2 text-sm">
            {last >= 1 && !reasonLeft
              ? "You kept a judgement of wrongness without a reason you could defend. Haidt called this pattern moral dumbfounding, and took it as a sign that the judgement came first and the reasons came after."
              : last >= 1 && reasonLeft
                ? "You kept your judgement and think you have a reason left. Royzman and colleagues argue this is common: many people do not really accept that the act is harmless, so their judgement may rest on a reason after all."
                : first >= 1
                  ? "Your judgement softened once your reasons were answered: your reasoning seems to have moved your verdict."
                  : "You did not judge it wrong to begin with, so there was nothing to be dumbfounded about."}
          </p>
          <p className="mt-1 text-sm text-muted">
            How common true dumbfounding is remains disputed: under a stricter procedure that took people&apos;s beliefs about harm into account, Royzman, Kim and Leeman (2015) estimated it at about zero.
          </p>
        </>
      )}
    </Frame>
  );
}
