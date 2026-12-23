"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A branching story through four personal-identity cases from the w5-l1 and w5-l2 briefs:
// teleporter, branch line, single half-brain transplant, fission. The learner answers each,
// then sees how the bodily, brain, psychological-continuity and Parfit (reductionist) views answer.
// Theory verdicts follow from the definitions in the briefs; no survey figures are shown,
// because the brief found no verified survey of teleporter intuitions.

type Theory = "body" | "brain" | "psych" | "parfit";
const THEORIES: { id: Theory; name: string }[] = [
  { id: "body", name: "Bodily criterion" },
  { id: "brain", name: "Brain criterion" },
  { id: "psych", name: "Psychological continuity" },
  { id: "parfit", name: "Parfit's reductionism" },
];

type Outcome = { label: string; destroyed?: boolean };
type Case = {
  title: string;
  story: string;
  question: string;
  before: string;
  originalDestroyed: boolean;
  outcomes: Outcome[];
  options: { id: string; label: string }[];
  verdicts: Record<Theory, { answer: string | null; why: string }>;
};

const CASES: Case[] = [
  {
    title: "1. The teleporter",
    story:
      "A machine scans your body and brain, destroys them, and builds a perfect copy on Mars from new matter. The person on Mars has all your memories and your character, and feels as if they just stepped out of the booth.",
    question: "Is the person on Mars you?",
    before: "You, on Earth",
    originalDestroyed: true,
    outcomes: [{ label: "Person on Mars" }],
    options: [
      { id: "yes", label: "Yes: I travelled" },
      { id: "no", label: "No: I died and a copy was made" },
      { id: "empty", label: "There is no deep fact about it" },
    ],
    verdicts: {
      body: { answer: "no", why: "Your body was destroyed. The Mars body is new matter." },
      brain: { answer: "no", why: "Your brain was destroyed. The Mars brain is a copy." },
      psych: { answer: "yes", why: "The Mars person is psychologically continuous with you, so on this view they are you." },
      parfit: {
        answer: "yes",
        why: "Relation R (psychological connectedness and continuity) holds, one-to-one, and on Parfit's wide view any reliable cause will do. That is what matters. There is no further fact, such as a soul, left to settle.",
      },
    },
  },
  {
    title: "2. The branch line",
    story:
      "Same machine, but this time it scans you without destroying you. You step out of the booth on Earth. Meanwhile a person with all your memories and character steps out on Mars.",
    question: "Which one is you?",
    before: "You, before the scan",
    originalDestroyed: false,
    outcomes: [{ label: "Person on Earth" }, { label: "Person on Mars" }],
    options: [
      { id: "earth", label: "The one on Earth" },
      { id: "mars", label: "The one on Mars" },
      { id: "both", label: "Both" },
      { id: "empty", label: "There is no deep fact about it" },
    ],
    verdicts: {
      body: { answer: "earth", why: "Only the Earth person has your body." },
      brain: { answer: "earth", why: "Only the Earth person has your brain." },
      psych: {
        answer: null,
        why: "A puzzle. Both are psychologically continuous with you. Identity is one-to-one, so at most one can be you, but nothing in the bare view makes one of them special.",
      },
      parfit: { answer: "empty", why: "R holds to both. What matters is preserved twice over; which one is \"me\" is an empty question." },
    },
  },
  {
    title: "3. Half a brain",
    story:
      "Your body is failing. Surgeons transplant one half of your brain into a new body; the other half is destroyed. The person who wakes up has your memories and character.",
    question: "Is the person who wakes up you?",
    before: "You, body failing",
    originalDestroyed: true,
    outcomes: [{ label: "Person with one half" }],
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
      { id: "empty", label: "There is no deep fact about it" },
    ],
    verdicts: {
      body: { answer: "no", why: "Your original body did not survive." },
      brain: { answer: "yes", why: "If enough of your brain survives, so do you, and here half of it carries your whole psychology." },
      psych: { answer: "yes", why: "The person is psychologically continuous with you, and there is only one of them." },
      parfit: { answer: "yes", why: "R holds, one-to-one. Here identity and what matters coincide, so it is fine to say it is you." },
    },
  },
  {
    title: "4. Fission",
    story:
      "Now both halves of your brain are transplanted, each into a new body. Two people wake up. Each has your memories and character, and each thinks they are you.",
    question: "What happened to you?",
    before: "You, before surgery",
    originalDestroyed: true,
    outcomes: [{ label: "Lefty" }, { label: "Righty" }],
    options: [
      { id: "both", label: "I am both of them" },
      { id: "one", label: "I am one of them" },
      { id: "neither", label: "I am neither: I died" },
      { id: "empty", label: "This is not well described as identity" },
    ],
    verdicts: {
      body: { answer: "neither", why: "Your original body is gone in both cases." },
      brain: { answer: null, why: "Unclear. Each has half your brain, and each half alone seemed enough in case 3." },
      psych: {
        answer: null,
        why: "The trilemma. You cannot be both, since they are two people. Being only one is arbitrary. Being neither is odd, since in case 3 either half alone would have been you.",
      },
      parfit: {
        answer: "empty",
        why: "Parfit concluded that what happens is not well described as identity. R holds to both, and R, not identity, is what matters.",
      },
    },
  },
];

const W = 560;
const H = 130;

function Diagram({ c }: { c: Case }) {
  const n = c.outcomes.length;
  const ys = n === 1 ? [62] : [34, 92];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label={`${c.before}${c.originalDestroyed ? ", destroyed" : ", survives"}, leads to: ${c.outcomes.map((o) => o.label).join(" and ")}.`}
    >
      <circle cx={90} cy={62} r={22} fill={C.a} fillOpacity={0.2} stroke={C.a} strokeWidth={2} />
      {c.originalDestroyed && (
        <g stroke={C.bad} strokeWidth={3}>
          <line x1={74} y1={46} x2={106} y2={78} />
          <line x1={106} y1={46} x2={74} y2={78} />
        </g>
      )}
      <text x={90} y={108} textAnchor="middle" fontSize="12" fill="currentColor">
        {c.before}
      </text>
      {ys.map((y, i) => (
        <g key={i}>
          <line x1={116} y1={62} x2={420} y2={y} stroke={C.soft} strokeWidth={2} strokeDasharray="6 4" />
          <circle cx={444} cy={y} r={20} fill={C.b} fillOpacity={0.2} stroke={C.b} strokeWidth={2} />
          <text x={470} y={y + 4} fontSize="12" fill="currentColor">
            {c.outcomes[i].label}
          </text>
        </g>
      ))}
      {!c.originalDestroyed && (
        <text x={90} y={124} textAnchor="middle" fontSize="11" fill={C.good}>
          (not destroyed)
        </text>
      )}
    </svg>
  );
}

export function IdentityCases() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(CASES.map(() => null));
  const c = CASES[i];
  const mine = answers[i];
  const finished = answers.every((a) => a !== null);
  const agree = THEORIES.map((t) => ({
    ...t,
    n: CASES.filter((cc, k) => answers[k] !== null && cc.verdicts[t.id].answer === answers[k]).length,
  }));

  return (
    <Frame
      title="Branching story: four cases, four theories"
      caption="Thought experiments, not data. Theory verdicts follow from each view as defined in this week's lessons. Agreeing with a theory is not the same as that theory being right."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a case">
        {CASES.map((cc, k) => (
          <Pill key={k} active={k === i} onClick={() => setI(k)}>
            {cc.title}
            {answers[k] !== null ? " ✓" : ""}
          </Pill>
        ))}
      </div>
      <div className="mt-3">
        <Diagram c={c} />
      </div>
      <p className="mt-2 text-sm">{c.story}</p>
      <p className="mt-3 text-sm font-medium">{c.question}</p>
      <div className="mt-2 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap">
        {c.options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={mine === o.id}
            onClick={() => setAnswers((a) => a.map((v, k) => (k === i ? o.id : v)))}
            className={`rounded-lg border px-3 py-2 text-left ${mine === o.id ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
          >
            {o.label}
          </button>
        ))}
      </div>

      {mine !== null && (
        <div className="mt-4 overflow-x-auto" aria-live="polite">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-1 pr-3 font-normal">View</th>
                <th className="py-1 pr-3 font-normal">Its answer</th>
                <th className="py-1 font-normal">Why</th>
              </tr>
            </thead>
            <tbody>
              {THEORIES.map((t) => {
                const v = c.verdicts[t.id];
                const label = v.answer === null ? "No clear answer" : c.options.find((o) => o.id === v.answer)?.label;
                const same = v.answer === mine;
                return (
                  <tr key={t.id} className="align-top">
                    <td className="py-1 pr-3 font-medium">{t.name}</td>
                    <td className="py-1 pr-3" style={{ color: same ? C.good : undefined, fontWeight: same ? 600 : undefined }}>
                      {label}
                      {same ? " (same as you)" : ""}
                    </td>
                    <td className="py-1 text-muted">{v.why}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {i < CASES.length - 1 && (
            <button type="button" className="mt-3 rounded border border-line px-3 py-1 text-sm" onClick={() => setI(i + 1)}>
              Next case
            </button>
          )}
        </div>
      )}

      {finished && (
        <div className="mt-4 rounded-lg border border-line p-4 text-sm">
          <p className="font-medium">How often your answers matched each view, across the four cases</p>
          <ul className="mt-2 space-y-1">
            {agree.map((t) => (
              <li key={t.id} className="flex items-center gap-3">
                <span className="w-48">{t.name}</span>
                <span className="inline-block h-3 rounded-sm" style={{ width: `${t.n * 40}px`, background: C.a }} aria-hidden="true" />
                <span className="tabular-nums">{t.n} of 4</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-muted">
            If no single view matched all your answers, you are in good company: these cases were built to pull the criteria apart. Ask which answer you would give up.
          </p>
          <button
            type="button"
            className="mt-2 text-accent underline underline-offset-2"
            onClick={() => {
              setAnswers(CASES.map(() => null));
              setI(0);
            }}
          >
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}
