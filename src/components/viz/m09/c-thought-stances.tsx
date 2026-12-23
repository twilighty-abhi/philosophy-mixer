"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Teaching illustration of how classic CBT, ACT and MBCT frame the same thought, following the w6-l3 brief.
// Not an exercise or treatment: it shows the different stances, not how anyone should handle their thoughts.
type Mode = "none" | "cbt" | "act" | "mbct";

const MODES: { id: Mode; label: string }[] = [
  { id: "none", label: "The thought" },
  { id: "cbt", label: "Classic CBT" },
  { id: "act", label: "ACT" },
  { id: "mbct", label: "MBCT" },
];

const TEXT: Record<Mode, { question: string; aim: string }> = {
  none: {
    question: "A thought arrives: \"I am going to fail.\"",
    aim: "Pick an approach to see how it frames the same thought.",
  },
  cbt: {
    question: "Is the thought true? What is the evidence for and against it?",
    aim: "Aim: change the content of the thought by testing it, so that a more balanced belief can replace it.",
  },
  act: {
    question: "Do you have to win this argument? Can the thought be noticed as a thought while you still act on what matters?",
    aim: "Aim: psychological flexibility. ACT does not try to reduce how often the thought comes, but how much it runs behaviour (cognitive defusion, then values and committed action).",
  },
  mbct: {
    question: "Can the thought be seen as a passing mental event rather than a fact?",
    aim: "Aim: in people who have been depressed, stop a small dip in mood from setting off the rumination that can restart depression.",
  },
};

const W = 640;
const H = 220;

export function ThoughtStances() {
  const [mode, setMode] = useState<Mode>("none");
  const t = TEXT[mode];

  // Where the thought cloud sits and how big it is in each view.
  const cloud =
    mode === "act"
      ? { x: 170, y: 70, s: 0.75, o: 0.7 }
      : mode === "mbct"
        ? { x: 470, y: 60, s: 0.85, o: 0.45 }
        : mode === "cbt"
          ? { x: 320, y: 62, s: 0.9, o: 1 }
          : { x: 320, y: 95, s: 1, o: 1 };
  const label = mode === "act" ? "I'm having the thought that I am going to fail" : "I am going to fail";

  return (
    <Frame
      title="One thought, three stances"
      caption="A teaching illustration of how each approach frames a thought, based on the descriptions in this lesson. It is not an exercise or a treatment, and it does not show which approach works better: trials find ACT and CBT broadly similar on average."
    >
      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`${MODES.find((m) => m.id === mode)?.label}. ${t.question} ${t.aim}`}>
        <g style={{ transform: `translate(${cloud.x}px, ${cloud.y}px) scale(${cloud.s})`, transition: "transform 1.2s ease, opacity 1.2s ease", opacity: cloud.o }}>
          <ellipse cx="0" cy="0" rx="150" ry="38" fill={C.soft} fillOpacity="0.18" stroke={C.soft} />
          <circle cx="-90" cy="-26" r="22" fill={C.soft} fillOpacity="0.18" />
          <circle cx="40" cy="-34" r="26" fill={C.soft} fillOpacity="0.18" />
          <text x="0" y="5" textAnchor="middle" fontSize={mode === "act" ? 12 : 16} fill="currentColor">
            {label}
          </text>
        </g>

        {mode === "cbt" && (
          <g>
            <rect x="40" y="135" width="250" height="70" rx="8" fill="none" stroke={C.bad} />
            <text x="165" y="156" textAnchor="middle" fontSize="12" fill={C.bad}>
              Evidence for
            </text>
            <text x="165" y="180" textAnchor="middle" fontSize="12" fill={C.soft}>
              (listed and weighed)
            </text>
            <rect x="350" y="135" width="250" height="70" rx="8" fill="none" stroke={C.good} />
            <text x="475" y="156" textAnchor="middle" fontSize="12" fill={C.good}>
              Evidence against
            </text>
            <text x="475" y="180" textAnchor="middle" fontSize="12" fill={C.soft}>
              (listed and weighed)
            </text>
            <text x="320" y="125" textAnchor="middle" fontSize="12" fill="currentColor">
              test the content
            </text>
          </g>
        )}

        {mode === "act" && (
          <g>
            <defs>
              <marker id="ts-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill={C.a} />
              </marker>
            </defs>
            <line x1="90" y1="170" x2="560" y2="170" stroke={C.a} strokeWidth="3" markerEnd="url(#ts-arrow)" />
            <text x="580" y="160" textAnchor="end" fontSize="13" fill={C.a}>
              values
            </text>
            <text x="90" y="195" fontSize="12" fill={C.soft}>
              committed action continues while the thought is present
            </text>
          </g>
        )}

        {mode === "mbct" && (
          <g>
            <line x1="40" y1="130" x2="600" y2="130" stroke={C.grid} strokeDasharray="5 5" />
            <text x="320" y="160" textAnchor="middle" fontSize="12" fill={C.soft}>
              thought drifts past as a mental event
            </text>
            <text x="320" y="185" textAnchor="middle" fontSize="12" fill={C.soft}>
              the low-mood to rumination loop is not fed
            </text>
          </g>
        )}
      </svg>
      <div aria-live="polite" className="mt-2 text-sm">
        <p className="font-semibold">{t.question}</p>
        <p className="mt-1 text-muted">{t.aim}</p>
      </div>
    </Frame>
  );
}
