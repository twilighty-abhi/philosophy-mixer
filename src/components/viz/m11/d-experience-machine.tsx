"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Choice = "in" | "out";

const REASONS = [
  { key: "do", label: "I want to actually do things, not just have the experience of doing them", view: "Nozick's first point: we care about doing, not only feeling." },
  { key: "be", label: "I want to be a certain kind of person, not just a body floating in a tank", view: "Nozick's second point: we care about who we are, not only how life feels." },
  { key: "real", label: "I want contact with reality, even if it is worse", view: "Nozick's third point: we value truth and real contact with the world." },
  { key: "trust", label: "I do not trust the machine to work as promised", view: "An objection to the argument: this is distrust of the machine, not evidence that experience is not all that matters." },
  { key: "people", label: "I would be leaving real people behind", view: "Concern for real relationships, which a hedonist would say matter only through the experiences they give." },
  { key: "pleasure", label: "Pleasant experience is what matters, so plugging in makes sense", view: "The hedonist's answer, which the argument is aimed against." },
];

export function ExperienceMachine() {
  const [first, setFirst] = useState<Choice | null>(null);
  const [reasons, setReasons] = useState<string[]>([]);
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [second, setSecond] = useState<Choice | null>(null);

  const reset = () => {
    setFirst(null);
    setReasons([]);
    setSecond(null);
    setStage(0);
  };
  const toggle = (k: string) => setReasons((r) => (r.includes(k) ? r.filter((x) => x !== k) : [...r, k]));

  // In the twist, staying in the machine is the status quo. Consistent answers mirror each other.
  const consistent = first !== null && second !== null && ((first === "out" && second === "out") || (first === "in" && second === "in"));
  const statusQuo = first === "out" && second === "in";

  const W = 640;
  const H = 120;
  const node = (x: number, label: string, sub: string, lit: boolean, col: string) => (
    <g>
      <rect x={x - 80} y={30} width={160} height={56} rx="10" fill={lit ? col : "none"} fillOpacity={lit ? 0.18 : 0} stroke={lit ? col : C.grid} strokeWidth={lit ? 2.5 : 1.5} />
      <text x={x} y={54} textAnchor="middle" fontSize="13" fontWeight="600" fill={lit ? "currentColor" : C.soft}>
        {label}
      </text>
      <text x={x} y={72} textAnchor="middle" fontSize="11" fill={C.soft}>
        {sub}
      </text>
    </g>
  );

  return (
    <Frame
      title="Your choice: the experience machine"
      caption="A thought experiment, not a study. Your answers stay on this page and are not saved. De Brigard's surveys found that many fewer people chose to leave a machine they were told they were already in than chose to stay out of one in the original version; the exact percentages could not be confirmed for this course."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Your answers so far. Original version: ${first === null ? "not chosen" : first === "in" ? "plug in" : "stay out"}. Already-plugged-in version: ${second === null ? "not chosen" : second === "in" ? "stay in" : "unplug"}.`}
      >
        <text x={160} y={18} textAnchor="middle" fontSize="11" fill={C.soft}>
          Version 1: you are in real life
        </text>
        <text x={480} y={18} textAnchor="middle" fontSize="11" fill={C.soft}>
          Version 2: you are already in a machine
        </text>
        {node(160, first === null ? "?" : first === "in" ? "Plug in" : "Stay out", "your first answer", first !== null, first === "in" ? C.b : C.a)}
        {node(480, second === null ? "?" : second === "in" ? "Stay in" : "Unplug", "your second answer", second !== null, second === "in" ? C.b : C.a)}
        <line x1={250} x2={385} y1={58} y2={58} stroke={stage >= 2 ? "currentColor" : C.grid} strokeDasharray="5 5" />
        <path d="M 380 52 L 389 58 L 380 64" fill="none" stroke={stage >= 2 ? "currentColor" : C.grid} strokeWidth="1.5" />
        <text x={320} y={106} textAnchor="middle" fontSize="11" fill={C.soft}>
          Blue: choosing reality. Orange: choosing the machine.
        </text>
      </svg>

      {stage === 0 && (
        <div className="mt-3 text-sm">
          <p>
            Scientists can plug your brain into a machine that gives you any experiences you like, for the rest of your life. Writing a great novel, falling in love, being admired. Inside, it feels exactly like real life, and you will not know you are in a machine. Would you plug in?
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Pill active={first === "in"} onClick={() => { setFirst("in"); setStage(1); }}>
              Plug in
            </Pill>
            <Pill active={first === "out"} onClick={() => { setFirst("out"); setStage(1); }}>
              Stay in real life
            </Pill>
          </div>
        </div>
      )}

      {stage === 1 && (
        <div className="mt-3 text-sm">
          <p>Why? Tick any reasons that fit, then continue.</p>
          <div className="mt-2 space-y-1">
            {REASONS.map((r) => (
              <label key={r.key} className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" checked={reasons.includes(r.key)} onChange={() => toggle(r.key)} />
                <span>{r.label}</span>
              </label>
            ))}
          </div>
          <button type="button" className="mt-3 rounded-md border border-line px-3 py-1" onClick={() => setStage(2)}>
            Continue
          </button>
        </div>
      )}

      {stage === 2 && (
        <div className="mt-3 text-sm">
          <p>
            Now a twist. You are told that you have <strong>already</strong> been living in such a machine, for years. Everything you know, including this page, is part of it. You can unplug now and wake up to your real life, which you know nothing about. Do you unplug?
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Pill active={second === "out"} onClick={() => { setSecond("out"); setStage(3); }}>
              Unplug and wake up
            </Pill>
            <Pill active={second === "in"} onClick={() => { setSecond("in"); setStage(3); }}>
              Stay where I am
            </Pill>
          </div>
        </div>
      )}

      {stage === 3 && (
        <div className="mt-3 space-y-2 text-sm" aria-live="polite">
          <p>
            <strong>
              {statusQuo
                ? "You chose reality the first time, but stayed in the machine the second time."
                : consistent
                  ? "Your two answers point the same way."
                  : "You chose the machine the first time, but chose to wake up the second time."}
            </strong>{" "}
            {statusQuo
              ? "That is the pattern De Brigard used to argue for status quo bias: a preference for whatever state you are already in. If reality really mattered most, you would want to wake up. Ask yourself which answer reflects what you value."
              : consistent
                ? "That is what Nozick's argument needs: a preference that does not depend on which side of the plug you start from. Many people in De Brigard's surveys did not stay consistent this way."
                : "Here your second answer favours reality while your first did not. It may reflect curiosity about the unknown real life, or a sense that reality matters after all."}
          </p>
          {reasons.length > 0 && (
            <div>
              <p className="text-muted">Where your reasons sit in the debate:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {REASONS.filter((r) => reasons.includes(r.key)).map((r) => (
                  <li key={r.key}>{r.view}</li>
                ))}
              </ul>
            </div>
          )}
          <button type="button" className="text-accent underline underline-offset-2" onClick={reset}>
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}
