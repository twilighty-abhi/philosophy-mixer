"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Choice = "none" | "assent" | "withhold";

const SCENES: Record<string, { label: string; event: string; impression: string; jolt: string; passion: string; other: string; act: string }> = {
  traffic: {
    label: "Traffic jam",
    event: "Stuck in traffic, late for a meeting",
    impression: "This is a disaster, and it is terrible",
    jolt: "Stomach drops, grip tightens",
    passion: "Rage: horn, swearing, a ruined morning",
    other: "Late is bad luck, not a disaster",
    act: "Send a message saying you will be late",
  },
  insult: {
    label: "An insult",
    event: "A colleague mocks your idea in a meeting",
    impression: "I have been wronged, and that is truly bad",
    jolt: "Face goes hot, heart speeds up",
    passion: "Anger: a sharp retort you later regret",
    other: "His remark is his act; my reply is mine",
    act: "Answer the point calmly, or let it go",
  },
  exam: {
    label: "Exam nerves",
    event: "The night before an exam",
    impression: "If I fail, it will be unbearable",
    jolt: "A rush of nerves",
    passion: "Fear: hours of anxious scrolling",
    other: "The result is not mine; the next hour is",
    act: "Revise one topic, then sleep",
  },
};

const W = 680;
const H = 300;

function Box({ x, y, w, h, title, text, on, colour }: { x: number; y: number; w: number; h: number; title: string; text: string; on: boolean; colour: string }) {
  return (
    <g opacity={on ? 1 : 0.3}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={on ? colour : C.soft} strokeWidth={on ? 2.5 : 1.5} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
        {title}
      </text>
      <foreignObject x={x + 6} y={y + 26} width={w - 12} height={h - 30}>
        <p style={{ fontSize: 11.5, lineHeight: 1.3, textAlign: "center", margin: 0 }}>{text}</p>
      </foreignObject>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, on }: { x1: number; y1: number; x2: number; y2: number; on: boolean }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? "currentColor" : C.grid} strokeWidth={2} markerEnd="url(#c-assent-arrow)" />;
}

export function AssentSteps() {
  const [scene, setScene] = useState("traffic");
  const [choice, setChoice] = useState<Choice>("none");
  const s = SCENES[scene];
  const assent = choice === "assent";
  const withhold = choice === "withhold";

  const label =
    choice === "none"
      ? `${s.label}: event, impression and first jolt shown. Waiting for your choice to assent or withhold assent.`
      : assent
        ? `${s.label}: you assented to the impression, which leads to a passion: ${s.passion}.`
        : `${s.label}: you withheld assent and judged instead "${s.other}", which leads to: ${s.act}.`;

  return (
    <Frame
      title="Slow motion: how a Stoic says an emotion forms"
      caption="A diagram of the Stoic model, not a measured process. The first jolt happens either way; the Stoics called it a pre-emotion and did not blame anyone for it. The passion only follows if you accept the impression as true."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(SCENES).map(([k, v]) => (
          <Pill
            key={k}
            active={scene === k}
            onClick={() => {
              setScene(k);
              setChoice("none");
            }}
          >
            {v.label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        <defs>
          <marker id="c-assent-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        <Box x={8} y={100} w={140} h={90} title="1. Event" text={s.event} on colour={C.a} />
        <Arrow x1={148} y1={145} x2={176} y2={145} on />
        <Box x={178} y={100} w={150} h={90} title="2. Impression" text={`"${s.impression}"`} on colour={C.a} />
        <line x1={253} y1={190} x2={253} y2={214} stroke={C.soft} strokeDasharray="3 3" />
        <text x={253} y={230} textAnchor="middle" fontSize="11" fill={C.soft}>
          pre-emotion: {s.jolt.toLowerCase()}
        </text>
        <Arrow x1={328} y1={145} x2={356} y2={145} on />
        <g>
          <polygon points="358,145 398,105 438,145 398,185" fill="none" stroke={choice === "none" ? C.b : "currentColor"} strokeWidth={2.5} />
          <text x={398} y={149} textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
            3. Assent?
          </text>
        </g>
        <Arrow x1={430} y1={128} x2={478} y2={68} on={assent} />
        <Arrow x1={430} y1={162} x2={478} y2={222} on={withhold} />
        <Box x={480} y={14} w={190} h={96} title="4a. Passion" text={s.passion} on={assent} colour={C.bad} />
        <Box x={480} y={186} w={190} h={106} title="4b. A different judgement" text={`"${s.other}". Then: ${s.act.toLowerCase()}.`} on={withhold} colour={C.good} />
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Step 3 is yours:</span>
        <Pill active={assent} onClick={() => setChoice("assent")}>
          Assent: accept the impression as true
        </Pill>
        <Pill active={withhold} onClick={() => setChoice("withhold")}>
          Withhold assent: question it first
        </Pill>
      </div>
    </Frame>
  );
}
