"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Fix = "integrate" | "declutter" | "steps";

const FIXES: Record<Fix, { label: string; why: string }> = {
  integrate: {
    label: "Put each label next to the part it describes",
    why: "Removes split attention: you no longer have to hold a number in mind while hunting for its key.",
  },
  declutter: {
    label: "Remove decoration and repeated text",
    why: "Every extra thing on screen has to be looked at and dismissed, which uses working memory without teaching anything.",
  },
  steps: {
    label: "Build it up one step at a time",
    why: "Shows simple before complex, so you never have to take in the whole thing at once.",
  },
};

const BOXES = [
  { x: 30, name: "Sensory register", note: "very brief trace of what the senses take in", short: "a very brief trace" },
  { x: 230, name: "Short-term store", note: "small capacity; rehearsal keeps items alive", short: "small; rehearsal keeps items alive" },
  { x: 430, name: "Long-term store", note: "holds information for much longer", short: "holds information for much longer" },
];

export function CognitiveLoadMakeover() {
  const [on, setOn] = useState<Record<Fix, boolean>>({ integrate: false, declutter: false, steps: false });
  const [step, setStep] = useState(3);
  const shown = on.steps ? step : 3;
  const count = Object.values(on).filter(Boolean).length;

  return (
    <Frame
      title="Try it: give a diagram a cognitive load makeover"
      caption="A teaching example. The content is the modal model from the start of this week. Switch the fixes on one at a time and notice how much less you need to hold in mind to read the diagram."
    >
      <div className="space-y-2">
        {(Object.keys(FIXES) as Fix[]).map((f) => (
          <label key={f} className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={on[f]}
              onChange={(e) => {
                setOn((o) => ({ ...o, [f]: e.target.checked }));
                if (f === "steps") setStep(1);
              }}
              className="mt-1 accent-[#2f7ed8]"
            />
            <span>
              <span className="font-medium">{FIXES[f].label}</span>
              {on[f] && <span className="block text-muted">{FIXES[f].why}</span>}
            </span>
          </label>
        ))}
      </div>
      <svg
        viewBox="0 0 640 300"
        className="mt-3 w-full"
        role="img"
        aria-label={`Diagram of the modal model with ${count} of 3 fixes applied${on.steps ? `, showing ${shown} of 3 stores` : ""}.`}
      >
        {!on.declutter && (
          <g>
            <text x={320} y={22} textAnchor="middle" fontSize="18" fontWeight={700} fill={C.b}>
              ★ THE AMAZING MODAL MODEL OF MEMORY ★
            </text>
            <text x={320} y={40} textAnchor="middle" fontSize="11" fill={C.soft}>
              (the modal model of memory, a model of memory with three stores of memory)
            </text>
            {[470, 520, 570, 615].map((cx) => (
              <circle key={cx} cx={cx} cy={265} r={14} fill={C.b} opacity={0.35} />
            ))}
            <rect x={4} y={50} width={632} height={244} rx={16} fill="none" stroke={C.b} strokeDasharray="2 6" strokeWidth={3} />
          </g>
        )}
        {BOXES.slice(0, shown).map((b, i) => (
          <g key={b.name}>
            <rect x={b.x} y={70} width={180} height={64} rx={10} fill={C.a} fillOpacity={0.12} stroke={C.a} strokeWidth={2} />
            {on.integrate ? (
              <>
                <text x={b.x + 90} y={98} textAnchor="middle" fontSize="14" fontWeight={600} fill="currentColor">
                  {b.name}
                </text>
                <text x={b.x + 90} y={118} textAnchor="middle" fontSize="10" fill={C.soft}>
                  {b.short}
                </text>
              </>
            ) : (
              <text x={b.x + 90} y={110} textAnchor="middle" fontSize="26" fontWeight={700} fill="currentColor">
                {i + 1}
              </text>
            )}
            {i < shown - 1 && <line x1={b.x + 182} x2={b.x + 196} y1={102} y2={102} stroke={C.soft} strokeWidth={2} markerEnd="url(#cl-arrow)" />}
          </g>
        ))}
        <defs>
          <marker id="cl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {shown >= 2 && on.integrate && (
          <text x={320} y={156} textAnchor="middle" fontSize="11" fill={C.soft}>
            rehearsal keeps items in the short-term store and helps copy them into the long-term store
          </text>
        )}
        {!on.integrate && (
          <g>
            <text x={30} y={186} fontSize="12" fontWeight={600} fill="currentColor">Key</text>
            {BOXES.slice(0, shown).map((b, i) => (
              <text key={b.name} x={30} y={204 + i * 16} fontSize="11" fill="currentColor">
                {i + 1}. {b.name}: {b.note}.
              </text>
            ))}
            {shown >= 2 && (
              <text x={30} y={204 + shown * 16} fontSize="11" fill="currentColor">
                Rehearsal (in 2) helps copy items into 3.
              </text>
            )}
          </g>
        )}
      </svg>
      {on.steps && (
        <div className="mt-1 flex items-center gap-3 text-sm">
          <button type="button" className="rounded-full border border-line px-3 py-1 disabled:opacity-40" disabled={step <= 1} onClick={() => setStep(step - 1)}>
            Back
          </button>
          <span className="text-muted">Step {step} of 3</span>
          <button type="button" className="rounded-full border border-line px-3 py-1 disabled:opacity-40" disabled={step >= 3} onClick={() => setStep(step + 1)}>
            Next part
          </button>
        </div>
      )}
    </Frame>
  );
}
