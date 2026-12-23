"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Step = { label: [string, string]; text: string };
type Scenario = { name: string; tone: string; habitual: Step[]; noticing: Step[] };

// The first three links are the same in both modes; they differ from "craving" on.
function shared(event: string, tone: string, percept: string): Step[] {
  return [
    { label: ["Conditions", "meet"], text: event },
    { label: ["Feeling", "tone"], text: tone },
    { label: ["Perception", ""], text: percept },
  ];
}

const SCENARIOS: Record<string, Scenario> = {
  horn: {
    name: "A car horn behind you",
    tone: "unpleasant",
    habitual: [
      ...shared(
        "A loud sound reaches the ear (form: the body and its senses) and an awareness of it arises (consciousness).",
        "Before any thought, the sound simply registers as unpleasant. This is the feeling tone: pleasant, unpleasant or neutral.",
        "The mind labels it: \"a car horn, right behind me\".",
      ),
      { label: ["Craving", ""], text: "\"This should not be happening.\" Grasping at things being other than they are. This is a mental formation: a habit of reacting, built up over many past moments." },
      { label: ["Clinging", "to a self"], text: "\"They are honking at me.\" The event is now about a permanent owner who has been wronged, and that owner must be defended." },
      { label: ["Dukkha", ""], text: "Irritation that lasts long after the sound has stopped. The horn took a second; the replaying of it can take the whole drive." },
    ],
    noticing: [
      ...shared(
        "A loud sound reaches the ear (form: the body and its senses) and an awareness of it arises (consciousness).",
        "Before any thought, the sound simply registers as unpleasant. This is the feeling tone: pleasant, unpleasant or neutral.",
        "The mind labels it: \"a car horn, right behind me\".",
      ),
      { label: ["Seen", "clearly"], text: "The unpleasant tone is noticed as a passing event: \"unpleasant, arising, already fading\". Nothing is added to it." },
      { label: ["No owner", "needed"], text: "The sound is one event among many conditions. There is no need to locate a fixed \"me\" that it has happened to." },
      { label: ["Less", "added"], text: "The sound was still unpleasant. What the tradition says can end is the extra layer of grasping, not the sound or the pain itself." },
    ],
  },
  praise: {
    name: "A colleague praises your work",
    tone: "pleasant",
    habitual: [
      ...shared(
        "Words reach the ear (form) and an awareness of them arises (consciousness).",
        "The words register as pleasant, before any reasoning about them.",
        "The mind labels it: \"praise, from someone whose opinion matters\".",
      ),
      { label: ["Craving", ""], text: "\"I want more of this, and I want it to last.\" Pleasant moments invite grasping too: wanting an impermanent thing to stay." },
      { label: ["Clinging", "to a self"], text: "\"I am someone who is admired.\" A fixed self-image forms around the praise and now needs protecting." },
      { label: ["Dukkha", ""], text: "Restless hunger for the next compliment, and a sting when it does not come. The pleasant moment has turned into a source of unease." },
    ],
    noticing: [
      ...shared(
        "Words reach the ear (form) and an awareness of them arises (consciousness).",
        "The words register as pleasant, before any reasoning about them.",
        "The mind labels it: \"praise, from someone whose opinion matters\".",
      ),
      { label: ["Seen", "clearly"], text: "The pleasant tone is noticed and enjoyed as a passing event, without the demand that it repeat." },
      { label: ["No owner", "needed"], text: "The praise is not turned into a permanent fact about a fixed \"me\" that must be maintained." },
      { label: ["Less", "added"], text: "The pleasure was real and is allowed. What drops away, on the tradition's account, is the grasping that would have followed it." },
    ],
  },
  queue: {
    name: "A slow queue",
    tone: "unpleasant",
    habitual: [
      ...shared(
        "The body stands still; the eyes take in a line that is not moving (form, consciousness).",
        "A faint unpleasant tone: restlessness, the subtle end of dukkha rather than pain.",
        "The mind labels it: \"waiting, wasting time\".",
      ),
      { label: ["Craving", ""], text: "\"I should be somewhere else by now.\" Grasping at the present being other than it is." },
      { label: ["Clinging", "to a self"], text: "\"My time is being wasted.\" The self appears as an owner whose possessions are being taken." },
      { label: ["Dukkha", ""], text: "Mounting frustration, rehearsed complaints, a tense body. The wait is no shorter for any of it." },
    ],
    noticing: [
      ...shared(
        "The body stands still; the eyes take in a line that is not moving (form, consciousness).",
        "A faint unpleasant tone: restlessness, the subtle end of dukkha rather than pain.",
        "The mind labels it: \"waiting, wasting time\".",
      ),
      { label: ["Seen", "clearly"], text: "The restlessness is noticed as a sensation in the body that rises and falls." },
      { label: ["No owner", "needed"], text: "Waiting is happening; it does not need a wronged owner at the centre of it." },
      { label: ["Less", "added"], text: "The queue is just as slow. On the tradition's account, the frustration piled on top of it is what can fall away." },
    ],
  },
};

const W = 640;
const H = 150;
const BOX = 90;
const GAP = (W - 6 * BOX) / 5;

export function CravingChain() {
  const [scenario, setScenario] = useState<keyof typeof SCENARIOS>("horn");
  const [mode, setMode] = useState<"habitual" | "noticing">("habitual");
  const [step, setStep] = useState(0);
  const sc = SCENARIOS[scenario];
  const steps = sc[mode];
  const current = steps[step];

  const colour = (i: number) => {
    if (i > step) return C.grid;
    if (i < 3) return C.a;
    return mode === "habitual" ? C.bad : C.good;
  };

  return (
    <Frame
      title="Step through it: how craving turns a moment into suffering"
      caption="A simplified teaching picture built only from the terms in this lesson, not a traditional formula. Buddhist texts set out the chain of conditions in more detail, and schools interpret it differently. The second mode shows what the tradition claims about this link; it is a claim of the tradition, not a tested finding."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(SCENARIOS).map(([k, s]) => (
          <Pill
            key={k}
            active={scenario === k}
            onClick={() => {
              setScenario(k as keyof typeof SCENARIOS);
              setStep(0);
            }}
          >
            {s.name}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={mode === "habitual"} onClick={() => setMode("habitual")}>
          Habitual reaction
        </Pill>
        <Pill active={mode === "noticing"} onClick={() => setMode("noticing")}>
          Feeling tone seen clearly
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${sc.name}, ${mode === "habitual" ? "habitual reaction" : "feeling tone seen clearly"}. Step ${step + 1} of 6: ${current.label.join(" ").trim()}.`}
      >
        {steps.map((s, i) => {
          const x = i * (BOX + GAP);
          const lit = i <= step;
          return (
            <g key={i}>
              {i > 0 && (
                <g>
                  <line x1={x - GAP + 2} x2={x - 6} y1={60} y2={60} stroke={i <= step ? colour(i) : C.grid} strokeWidth="2" />
                  <path d={`M ${x - 10} 55 L ${x - 3} 60 L ${x - 10} 65`} fill="none" stroke={i <= step ? colour(i) : C.grid} strokeWidth="2" />
                </g>
              )}
              <rect
                x={x}
                y={30}
                width={BOX}
                height={60}
                rx="8"
                fill={lit ? colour(i) : "none"}
                fillOpacity={lit ? (i === step ? 0.28 : 0.12) : 0}
                stroke={colour(i)}
                strokeWidth={i === step ? 3 : 1.5}
              />
              <text x={x + BOX / 2} y={s.label[1] ? 56 : 64} textAnchor="middle" fontSize="12.5" fontWeight={i === step ? 700 : 500} fill={lit ? "currentColor" : C.soft}>
                {s.label[0]}
              </text>
              {s.label[1] && (
                <text x={x + BOX / 2} y={72} textAnchor="middle" fontSize="12.5" fontWeight={i === step ? 700 : 500} fill={lit ? "currentColor" : C.soft}>
                  {s.label[1]}
                </text>
              )}
              <text x={x + BOX / 2} y={112} textAnchor="middle" fontSize="11" fill={C.soft}>
                {i + 1}
              </text>
            </g>
          );
        })}
        <text x={0} y={16} fontSize="11" fill={C.soft}>
          Feeling tone here: {sc.tone}
        </text>
        <text x={W} y={138} textAnchor="end" fontSize="11" fill={C.soft}>
          {mode === "habitual" ? "Second noble truth: craving is the cause" : "Third noble truth: it can end"}
        </text>
      </svg>
      <p className="mt-2 min-h-16 text-sm" aria-live="polite">
        <strong>
          {step + 1}. {current.label.join(" ").trim()}.
        </strong>{" "}
        {current.text}
      </p>
      <div className="mt-2 flex flex-wrap gap-3 text-sm">
        <button type="button" className="rounded-md border border-line px-3 py-1 disabled:opacity-40" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Back
        </button>
        <button type="button" className="rounded-md border border-line px-3 py-1 disabled:opacity-40" disabled={step === 5} onClick={() => setStep((s) => s + 1)}>
          Next link
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep(0)}>
          Start again
        </button>
      </div>
    </Frame>
  );
}
