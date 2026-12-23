"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Illustrative model, not real data. The avoidance cycle described in learning accounts of
// anxiety: escape brings quick relief, which rewards avoidance, and the feared outcome is
// never tested. The second path shows staying in the situation, as in exposure research.
// The encounter chart uses made-up numbers to show the direction each path tends to push.

type Path = "avoid" | "stay";

const STEPS: Record<Path, { title: string; text: string }[]> = {
  avoid: [
    { title: "Feared situation", text: "A cue appears: a crowded lift, a racing heartbeat, a dog on the path." },
    { title: "Anxiety rises", text: "The body's alarm fires and the mind predicts something bad is about to happen." },
    { title: "Escape or avoid", text: "The person leaves, or never goes in the first place." },
    { title: "Quick relief", text: "Anxiety drops at once. Relief rewards the escape, so escape becomes more likely next time, and the prediction is never tested." },
  ],
  stay: [
    { title: "Feared situation", text: "The same cue appears." },
    { title: "Anxiety rises", text: "The alarm fires and the same bad outcome is predicted." },
    { title: "Stay in the situation", text: "The person remains long enough to see what actually happens." },
    { title: "Prediction not met", text: "The feared outcome does not occur. That surprise is the material for new learning: 'this cue can be safe'." },
  ],
};

const PEAKS: Record<Path, number[]> = {
  avoid: [7, 7.3, 7.6, 7.8, 8, 8.1],
  stay: [7, 6.4, 5.6, 4.9, 4.3, 3.8],
};

const W = 640;
const H = 300;
const CX = 185;
const CY = 150;
const R = 105;

export function AnxietyCycle() {
  const [path, setPath] = useState<Path>("avoid");
  const [step, setStep] = useState(0);
  const steps = STEPS[path];
  const colour = path === "avoid" ? C.bad : C.good;

  const pos = (i: number) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 2;
    return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
  };

  // Encounter chart on the right.
  const cx0 = 380;
  const cx1 = 625;
  const cy0 = 40;
  const cy1 = 250;
  const ex = (i: number) => cx0 + (i / 5) * (cx1 - cx0);
  const ey = (v: number) => cy1 - (v / 10) * (cy1 - cy0);

  return (
    <Frame
      title="The avoidance cycle, and what changes when someone stays"
      caption="An illustrative model, not real data. The loop shows the learning account of why avoidance keeps fear going. The chart's numbers are made up to show the direction each path tends to push over repeated encounters. In research, exposure is planned and guided by a trained therapist."
    >
      <div className="flex flex-wrap gap-2">
        <Pill
          active={path === "avoid"}
          onClick={() => {
            setPath("avoid");
            setStep(0);
          }}
        >
          Path 1: avoid
        </Pill>
        <Pill
          active={path === "stay"}
          onClick={() => {
            setPath("stay");
            setStep(0);
          }}
        >
          Path 2: stay
        </Pill>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${path === "avoid" ? "Avoidance" : "Staying"} path, step ${step + 1} of 4: ${steps[step].title}. Made-up peak anxiety over six encounters ${path === "avoid" ? "creeps up" : "falls"}, from ${PEAKS[path][0]} to ${PEAKS[path][5]} out of 10.`}
      >
        <defs>
          <marker id="a-cycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={C.soft} />
          </marker>
        </defs>
        {steps.map((_, i) => {
          const a1 = -Math.PI / 2 + (i * Math.PI) / 2 + 0.42;
          const a2 = -Math.PI / 2 + ((i + 1) * Math.PI) / 2 - 0.42;
          const p1 = { x: CX + R * Math.cos(a1), y: CY + R * Math.sin(a1) };
          const p2 = { x: CX + R * Math.cos(a2), y: CY + R * Math.sin(a2) };
          return <path key={i} d={`M${p1.x},${p1.y} A${R},${R} 0 0 1 ${p2.x},${p2.y}`} fill="none" stroke={C.soft} strokeWidth="1.5" markerEnd="url(#a-cycle-arrow)" />;
        })}
        {steps.map((s, i) => {
          const p = pos(i);
          const on = i === step;
          return (
            <g key={s.title}>
              <rect x={p.x - 68} y={p.y - 17} width={136} height={34} rx={17} fill={on ? colour : "var(--card)"} stroke={on ? colour : C.soft} strokeWidth="1.5" />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight={on ? 700 : 400} fill={on ? "#fff" : "currentColor"}>
                {s.title}
              </text>
            </g>
          );
        })}
        <text x={CX} y={CY - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          fear prediction
        </text>
        <text x={CX} y={CY + 12} textAnchor="middle" fontSize="11" fill={colour}>
          {path === "avoid" ? "kept, untested" : "challenged"}
        </text>

        {[0, 5, 10].map((g) => (
          <g key={g}>
            <line x1={cx0} x2={cx1} y1={ey(g)} y2={ey(g)} stroke={C.grid} />
            <text x={cx0 - 6} y={ey(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <text x={(cx0 + cx1) / 2} y={cy0 - 18} textAnchor="middle" fontSize="12" fill={C.soft}>
          Peak anxiety at each encounter (made up)
        </text>
        {(["avoid", "stay"] as Path[]).map((k) => (
          <polyline
            key={k}
            fill="none"
            stroke={k === "avoid" ? C.bad : C.good}
            strokeWidth={k === path ? 3 : 1.5}
            opacity={k === path ? 1 : 0.3}
            points={PEAKS[k].map((v, i) => `${ex(i)},${ey(v)}`).join(" ")}
          />
        ))}
        {PEAKS[path].map((v, i) => (
          <circle key={i} cx={ex(i)} cy={ey(v)} r={4} fill={colour} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <text key={i} x={ex(i)} y={cy1 + 18} textAnchor="middle" fontSize="11" fill={C.soft}>
            {i + 1}
          </text>
        ))}
        <text x={(cx0 + cx1) / 2} y={cy1 + 36} textAnchor="middle" fontSize="11" fill={C.soft}>
          encounter
        </text>
      </svg>
      <div className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p>
          <strong>
            Step {step + 1} of 4: {steps[step].title}.
          </strong>{" "}
          {steps[step].text}
        </p>
      </div>
      <div className="mt-2 flex gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep((s) => (s + 3) % 4)}>
          Previous step
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setStep((s) => (s + 1) % 4)}>
          Next step
        </button>
      </div>
    </Frame>
  );
}
