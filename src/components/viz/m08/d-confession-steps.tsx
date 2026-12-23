"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A stepped diagram of the processes described in Kassin (2005) and Kassin and colleagues (2010),
// seen from the position of an innocent suspect. It carries no probabilities.
type Step = {
  short: string;
  title: string;
  happens: string;
  why: string;
  feeds: "compliant" | "internalised" | "both" | "neither yet";
  safeguard: string;
};

const STEPS: Step[] = [
  {
    short: "Rights",
    title: "1. Waiving rights",
    happens: "An innocent person is asked to talk and agrees without a lawyer.",
    why: "Kassin (2005) reports that innocent people often waive their rights, believing their innocence will protect them. The review treats that belief itself as a risk factor.",
    feeds: "neither yet",
    safeguard: "Knowing that innocence is not a shield is the first protection.",
  },
  {
    short: "Hours",
    title: "2. A long, isolating session",
    happens: "Questioning goes on for many hours, away from anyone familiar.",
    why: "Very long sessions are one of the interrogation risk factors in Kassin and colleagues (2010). Isolation and length build stress and fatigue.",
    feeds: "compliant",
    safeguard: "Recording the full session makes its length and conditions visible to others later.",
  },
  {
    short: "False evidence",
    title: "3. Evidence that does not exist",
    happens: "The person is told there is evidence against them, for example a witness, when there is none.",
    why: "Presenting false evidence is legal for police in the US and some other places. It can persuade people that their own memory must be wrong. In Kassin and Kiechel (1996), a fast pace combined with a false witness raised signing, internalising and confabulating.",
    feeds: "internalised",
    safeguard: "False evidence is listed as a risk factor in the 2010 review.",
  },
  {
    short: "Minimising",
    title: "4. It is not that serious",
    happens: "The offence is described as understandable or minor, with a hint that confessing will go better.",
    why: "Minimisation and implied leniency signal that confessing leads to a better outcome. Russano and colleagues (2005) found they raised true and false confessions alike.",
    feeds: "compliant",
    safeguard: "Information-gathering interviews use open questions and rapport instead.",
  },
  {
    short: "Relief",
    title: "5. Short-term relief",
    happens: "Signing seems like the way to end the session and go home.",
    why: "A short-term gain, getting out of the room, can outweigh distant consequences that feel unreal to someone who knows they are innocent.",
    feeds: "compliant",
    safeguard: "Seeing the trade for what it is: the consequences of a confession last far longer than the session.",
  },
  {
    short: "Afterwards",
    title: "6. The confession takes on a life of its own",
    happens: "The statement reaches court, sometimes with accurate details of the crime.",
    why: "In Garrett's analysis of DNA exonerations, 38 of 40 false confessions contained rich, accurate crime details, which Garrett attributes to contamination. Juries find confessions persuasive even when other evidence contradicts them.",
    feeds: "both",
    safeguard: "A recording of the whole interrogation, recommended by Kassin and colleagues (2010), lets others check what the person was told.",
  },
];

const FEEDS: Record<Step["feeds"], string> = {
  compliant: "Mainly a compliant false confession: the person knows they are innocent but goes along.",
  internalised: "Mainly an internalised false confession: the person starts to believe they did it.",
  both: "Either kind, once it is in the record.",
  "neither yet": "No confession yet, but the conditions for one are now in place.",
};

const W = 640;
const H = 220;

export function ConfessionPressureSteps() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  const n = STEPS.length;
  const stepW = (W - 40) / n;
  const rise = (H - 70) / n;

  return (
    <Frame
      title="How pressure builds on an innocent suspect"
      caption="A diagram of the processes described in the research reviews (Kassin 2005; Kassin and colleagues 2010), not a model. It shows no probabilities: the research cannot say how often each step leads to a false confession, and real cases do not always follow this order."
    >
      <div className="flex flex-wrap gap-2">
        {STEPS.map((st, k) => (
          <Pill key={k} active={i === k} onClick={() => setI(k)}>
            {k + 1}. {st.short}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Staircase of six steps. Step ${i + 1} of ${n} is highlighted: ${s.title}.`}
      >
        {STEPS.map((st, k) => {
          const x = 20 + k * stepW;
          const top = H - 30 - (k + 1) * rise;
          const active = k === i;
          const past = k < i;
          return (
            <g key={k}>
              <rect
                x={x + 2}
                y={top}
                width={stepW - 4}
                height={H - 30 - top}
                rx="4"
                fill={active ? C.bad : past ? C.b : C.grid}
                opacity={active ? 0.9 : past ? 0.45 : 1}
              />
              <text x={x + stepW / 2} y={top - 8} textAnchor="middle" fontSize="12" fill={active ? "currentColor" : C.soft} fontWeight={active ? 600 : 400}>
                {st.short}
              </text>
              <text x={x + stepW / 2} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
                step {k + 1}
              </text>
            </g>
          );
        })}
        <circle cx={20 + i * stepW + stepW / 2} cy={H - 30 - (i + 1) * rise - 26} r="7" fill="currentColor" />
        <line x1="20" x2={W - 20} y1={H - 30} y2={H - 30} stroke={C.soft} />
      </svg>
      <div className="mt-3 space-y-2 text-sm">
        <p className="font-semibold">{s.title}</p>
        <p>
          <span className="text-muted">What happens: </span>
          {s.happens}
        </p>
        <p>
          <span className="text-muted">What the research says: </span>
          {s.why}
        </p>
        <p>
          <span className="text-muted">Which kind it feeds: </span>
          {FEEDS[s.feeds]}
        </p>
        <p>
          <span className="text-muted">Safeguard: </span>
          {s.safeguard}
        </p>
      </div>
      <div className="mt-3 flex gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={i === 0} onClick={() => setI(i - 1)}>
          Previous step
        </button>
        <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={i === n - 1} onClick={() => setI(i + 1)}>
          Next step
        </button>
      </div>
    </Frame>
  );
}
