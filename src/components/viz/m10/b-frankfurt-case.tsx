"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Frankfurt's (1969) Jones and Black case, stepped through as two routes to the same act.
// The learner switches between what actually happens and what would have happened,
// then answers two questions and sees which principle their answers put pressure on.

type Route = "actual" | "counterfactual";

const STEPS: Record<Route, { label: string; detail: string }[]> = {
  actual: [
    { label: "Black installs a device", detail: "Black, a neuroscientist, can monitor Jones's brain and take over if he needs to." },
    { label: "Jones deliberates", detail: "Jones thinks it over. He shows no sign of choosing B." },
    { label: "Device stays idle", detail: "Black never intervenes. Nothing pushes Jones." },
    { label: "Jones does A", detail: "He does A for his own reasons, exactly as he would have with no device at all." },
  ],
  counterfactual: [
    { label: "Black installs a device", detail: "The same set-up as before." },
    { label: "Jones leans towards B", detail: "Suppose Jones had started to show signs of choosing B." },
    { label: "Device takes over", detail: "Black would have stepped in and made Jones choose A." },
    { label: "Jones does A", detail: "Either way, Jones ends up doing A. He could not have done otherwise." },
  ],
};

const W = 640;
const H = 150;

export function FrankfurtCase() {
  const [route, setRoute] = useState<Route>("actual");
  const [step, setStep] = useState(0);
  const [couldOtherwise, setCouldOtherwise] = useState<boolean | null>(null);
  const [responsible, setResponsible] = useState<boolean | null>(null);
  const steps = STEPS[route];
  const x = (i: number) => 70 + i * 167;

  let verdict = "";
  if (couldOtherwise !== null && responsible !== null) {
    if (!couldOtherwise && responsible)
      verdict =
        "This is the pattern Frankfurt was after. If Jones is responsible but could not have done otherwise, then the principle that responsibility needs the ability to do otherwise (the principle of alternative possibilities) is false. What seems to matter is where the act came from: Jones himself.";
    else if (!couldOtherwise && !responsible)
      verdict =
        "You keep the traditional principle: no alternatives, no responsibility. Critics of Frankfurt argue along these lines, for example that some small alternative remains (Jones's first sign of leaning to B), or doubt that a perfect intervener could exist.";
    else if (couldOtherwise && responsible)
      verdict =
        "You think Jones could have done otherwise. Look again at the other route: whatever he started to do, the device would have made him do A. Some critics do say a small alternative remains, the first flicker of leaning towards B, and that this is enough.";
    else
      verdict =
        "You think Jones could have done otherwise but is still not responsible. That breaks the link from the other side: then the ability to do otherwise would not be what makes someone responsible either.";
  }

  return (
    <Frame
      title="Frankfurt's case: two routes to the same act"
      caption="A thought experiment, not data. Based on Harry Frankfurt's 1969 case of Jones and Black. Step through both routes, then answer the two questions."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={route === "actual"} onClick={() => { setRoute("actual"); setStep(0); }}>
          What actually happens
        </Pill>
        <Pill active={route === "counterfactual"} onClick={() => { setRoute("counterfactual"); setStep(0); }}>
          What would have happened
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${route === "actual" ? "Actual route" : "Counterfactual route"}, step ${step + 1} of 4: ${steps[step].label}. ${steps[step].detail}`}
      >
        <line x1={x(0)} x2={x(3)} y1={60} y2={60} stroke={C.grid} strokeWidth={2} />
        <line x1={x(0)} x2={x(step)} y1={60} y2={60} stroke={route === "actual" ? C.a : C.b} strokeWidth={3} />
        {steps.map((s, i) => {
          const done = i <= step;
          const intervene = route === "counterfactual" && i === 2;
          const idle = route === "actual" && i === 2;
          return (
            <g key={i}>
              <circle
                cx={x(i)}
                cy={60}
                r={14}
                fill={done ? (route === "actual" ? C.a : C.b) : "none"}
                fillOpacity={done ? 0.2 : 1}
                stroke={done ? (route === "actual" ? C.a : C.b) : C.soft}
                strokeWidth={i === step ? 3 : 1.5}
                strokeDasharray={idle ? "4 3" : undefined}
              />
              <text x={x(i)} y={65} textAnchor="middle" fontSize="12" fill="currentColor">
                {i + 1}
              </text>
              <text x={x(i)} y={100} textAnchor="middle" fontSize="12" fill={done ? "currentColor" : C.soft} fontWeight={i === step ? 700 : 400}>
                {s.label}
              </text>
              {intervene && done && (
                <text x={x(i)} y={30} textAnchor="middle" fontSize="11" fill={C.b}>
                  intervenes
                </text>
              )}
              {idle && done && (
                <text x={x(i)} y={30} textAnchor="middle" fontSize="11" fill={C.soft}>
                  never used
                </text>
              )}
            </g>
          );
        })}
        <text x={W / 2} y={135} textAnchor="middle" fontSize="11" fill={C.soft}>
          {route === "actual" ? "Actual route: the device sits idle" : "Counterfactual route: the device forces A"}
        </text>
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {steps[step].detail}
      </p>
      <div className="mt-2 flex gap-3 text-sm">
        <button type="button" className="rounded border border-line px-3 py-1 disabled:opacity-40" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Previous step
        </button>
        <button type="button" className="rounded border border-line px-3 py-1 disabled:opacity-40" disabled={step === 3} onClick={() => setStep((s) => s + 1)}>
          Next step
        </button>
      </div>

      <div className="mt-4 space-y-3 rounded-lg border border-line p-4 text-sm">
        <div>
          <p className="font-medium">1. Could Jones have done otherwise than A?</p>
          <div className="mt-2 flex gap-2">
            <Pill active={couldOtherwise === true} onClick={() => setCouldOtherwise(true)}>Yes</Pill>
            <Pill active={couldOtherwise === false} onClick={() => setCouldOtherwise(false)}>No</Pill>
          </div>
        </div>
        <div>
          <p className="font-medium">2. Is Jones morally responsible for doing A?</p>
          <div className="mt-2 flex gap-2">
            <Pill active={responsible === true} onClick={() => setResponsible(true)}>Yes</Pill>
            <Pill active={responsible === false} onClick={() => setResponsible(false)}>No</Pill>
          </div>
        </div>
        {verdict && (
          <p className="text-muted" aria-live="polite">
            {verdict}
          </p>
        )}
      </div>
    </Frame>
  );
}
