"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Illustrative model of the cognitive-behavioural account of OCD (Salkovskis 1985), not
// real data. The same intrusive thought takes different routes depending on how it is
// appraised. Read as meaningful and dangerous, it leads to anxiety, a compulsion and brief
// relief, which strengthens the appraisal for next time. Read as mental noise, it fades.

type Appraisal = "danger" | "noise";

const ROUTES: Record<Appraisal, { node: string; note: string }[]> = {
  danger: [
    { node: "Intrusive thought", note: "\"What if I left the cooker on and the house burns down?\" Thoughts like this are very common." },
    { node: "Appraisal: it matters", note: "\"Having this thought means it could happen, and it is my responsibility to prevent it.\"" },
    { node: "Anxiety and urge", note: "Distress rises, along with a strong urge to put things right." },
    { node: "Compulsion", note: "Going back to check, perhaps several times, or a mental ritual." },
    { node: "Brief relief", note: "Anxiety drops for now. The relief rewards the ritual, and the feared outcome is never tested, so the appraisal is strengthened for next time." },
  ],
  noise: [
    { node: "Intrusive thought", note: "The same thought: \"What if I left the cooker on?\"" },
    { node: "Appraisal: just noise", note: "\"Odd thought. Minds produce these.\" It is not treated as a warning or a responsibility." },
    { node: "Little anxiety", note: "There is a flicker of discomfort, but no strong urge to act." },
    { node: "No ritual", note: "Nothing is done to neutralise the thought." },
    { node: "Thought fades", note: "Attention moves on. Nothing teaches the mind that this thought is dangerous." },
  ],
};

const W = 640;
const H = 150;

export function OcdAppraisalLoop() {
  const [appraisal, setAppraisal] = useState<Appraisal>("danger");
  const [step, setStep] = useState(0);
  const route = ROUTES[appraisal];
  const colour = appraisal === "danger" ? C.bad : C.good;
  const gap = W / route.length;
  const bw = gap - 16;

  return (
    <Frame
      title="Same thought, two appraisals"
      caption="An illustrative model of the cognitive-behavioural account (Salkovskis 1985), not real data. Its core claim is that the meaning given to an intrusive thought, not the thought itself, drives the cycle. Appraisal beliefs are linked to OCD symptoms, but whether they cause the disorder is less clear."
    >
      <div className="flex flex-wrap gap-2">
        <Pill
          active={appraisal === "danger"}
          onClick={() => {
            setAppraisal("danger");
            setStep(0);
          }}
        >
          Read as meaningful and dangerous
        </Pill>
        <Pill
          active={appraisal === "noise"}
          onClick={() => {
            setAppraisal("noise");
            setStep(0);
          }}
        >
          Read as mental noise
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${appraisal === "danger" ? "Danger appraisal" : "Noise appraisal"} route, step ${step + 1} of ${route.length}: ${route[step].node}.${appraisal === "danger" ? " The route loops back from relief to the next intrusive thought." : " The route ends with the thought fading."}`}
      >
        <defs>
          <marker id="a-ocd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {route.map((r, i) => {
          const x = i * gap + 8;
          const on = i === step;
          const done = i <= step;
          return (
            <g key={r.node}>
              <rect x={x} y={40} width={bw} height={46} rx={10} fill={on ? colour : "var(--card)"} stroke={done ? colour : C.soft} strokeWidth="1.5" />
              {r.node.split(": ").map((line, j, arr) => (
                <text key={j} x={x + bw / 2} y={63 + (j - (arr.length - 1) / 2) * 14 + 4} textAnchor="middle" fontSize="11" fontWeight={on ? 700 : 400} fill={on ? "#fff" : "currentColor"}>
                  {j === 0 && arr.length > 1 ? `${line}:` : line}
                </text>
              ))}
              {i < route.length - 1 && <line x1={x + bw + 1} x2={x + gap - 1} y1={63} y2={63} stroke={C.soft} strokeWidth="1.5" markerEnd="url(#a-ocd-arrow)" />}
            </g>
          );
        })}
        {appraisal === "danger" ? (
          <>
            <path
              d={`M${(route.length - 1) * gap + 8 + bw / 2},86 C${(route.length - 1) * gap + 8 + bw / 2},130 ${8 + bw / 2},130 ${8 + bw / 2},90`}
              fill="none"
              stroke={C.bad}
              strokeDasharray="5 4"
              strokeWidth="1.5"
              markerEnd="url(#a-ocd-arrow)"
            />
            <text x={W / 2} y={143} textAnchor="middle" fontSize="11" fill={C.bad}>
              next time: the thought feels more important and returns more readily
            </text>
          </>
        ) : (
          <text x={W / 2} y={120} textAnchor="middle" fontSize="11" fill={C.good}>
            no loop: the thought is not reinforced
          </text>
        )}
        <text x={W / 2} y={22} textAnchor="middle" fontSize="12" fill={C.soft}>
          {appraisal === "danger" ? "The appraisal turns a common thought into a cycle" : "The same thought, given little meaning"}
        </text>
      </svg>
      <div className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p>
          <strong>
            Step {step + 1} of {route.length}: {route[step].node}.
          </strong>{" "}
          {route[step].note}
        </p>
      </div>
      <div className="mt-2 flex gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep((s) => (s + route.length - 1) % route.length)}>
          Previous step
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep((s) => (s + 1) % route.length)}>
          Next step
        </button>
      </div>
    </Frame>
  );
}
