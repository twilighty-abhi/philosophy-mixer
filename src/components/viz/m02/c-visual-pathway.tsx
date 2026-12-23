"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Field = "left" | "right" | "both";

const STEPS = [
  {
    label: "1. Light",
    text: "Light from the left half of the scene (blue) and the right half (orange) enters both eyes. Each half lands on the opposite side of each retina.",
  },
  {
    label: "2. Retina",
    text: "Rods and cones transduce the light. Other retinal neurons process it, and the signal leaves each eye through the optic nerve. Where the nerve exits there are no photoreceptors: the blind spot.",
  },
  {
    label: "3. Crossing",
    text: "Some fibres from each eye cross to the other side. The result: each side of the brain receives the opposite half of the visual field, from both eyes.",
  },
  {
    label: "4. Thalamus",
    text: "The signals reach a relay station in the thalamus, deep in the middle of the brain.",
  },
  {
    label: "5. V1",
    text: "From the thalamus they travel to primary visual cortex (V1) at the back of the head. Here Hubel and Wiesel found cells tuned to edges at particular orientations.",
  },
  {
    label: "6. Two streams",
    text: "From V1, a ventral stream runs down into the temporal lobe (recognising what things are) and a dorsal stream runs up into the parietal lobe (guiding action: where things are and how to reach them). The streams interact heavily.",
  },
];

// Top-down view coordinates (front of head at top).
const LE = { x: 140, y: 112 };
const RE = { x: 240, y: 112 };
const X = { x: 190, y: 182 };
const LT = { x: 135, y: 232 };
const RT = { x: 245, y: 232 };
const LV = { x: 150, y: 330 };
const RV = { x: 230, y: 330 };

const p = (pts: { x: number; y: number }[]) => pts.map((q) => `${q.x},${q.y}`).join(" ");

export function VisualPathwayExplorer() {
  const [step, setStep] = useState(0);
  const [field, setField] = useState<Field>("both");

  const show = (s: number) => step >= s;
  const on = (f: "left" | "right") => field === "both" || field === f;
  const col = (f: "left" | "right") => (f === "left" ? C.a : C.b);
  const op = (f: "left" | "right") => (on(f) ? 1 : 0.12);

  // Right half of each retina sees the left visual field.
  const retina = (eye: { x: number; y: number }, half: "left" | "right") => {
    const r = 22;
    const a0 = half === "right" ? 0 : Math.PI / 2;
    const a1 = half === "right" ? Math.PI / 2 : Math.PI;
    const x0 = eye.x + r * Math.cos(a0);
    const y0 = eye.y + r * Math.sin(a0);
    const x1 = eye.x + r * Math.cos(a1);
    const y1 = eye.y + r * Math.sin(a1);
    return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
  };

  const flow = (pts: { x: number; y: number }[], f: "left" | "right", key: string) => (
    <polyline key={key} points={p(pts)} fill="none" stroke={col(f)} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={op(f)} strokeDasharray="7 7">
      {on(f) && <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite" />}
    </polyline>
  );

  // Fibres for each stage: left-field signals (blue) end in the right hemisphere.
  const toCross: { pts: { x: number; y: number }[]; f: "left" | "right" }[] = [
    { pts: [{ x: LE.x + 10, y: LE.y + 20 }, { x: X.x - 4, y: X.y - 6 }, X, { x: RT.x - 20, y: RT.y - 26 }], f: "left" },
    { pts: [{ x: LE.x - 10, y: LE.y + 20 }, { x: LT.x - 4, y: LT.y - 40 }, { x: LT.x - 6, y: LT.y - 26 }], f: "right" },
    { pts: [{ x: RE.x - 10, y: RE.y + 20 }, { x: X.x + 4, y: X.y - 6 }, X, { x: LT.x + 20, y: LT.y - 26 }], f: "right" },
    { pts: [{ x: RE.x + 10, y: RE.y + 20 }, { x: RT.x + 4, y: RT.y - 40 }, { x: RT.x + 6, y: RT.y - 26 }], f: "left" },
  ];

  const ariaField = field === "both" ? "both halves of the visual field" : `the ${field} half of the visual field`;

  return (
    <Frame
      title="Follow the signal from eye to cortex"
      caption="A simplified diagram, not to scale. Left: the brain seen from above, with the eyes at the top. Right: the left side of the brain seen from the side, front to the left. Pick a half of the visual field to see that it always ends up in the opposite hemisphere, coming from both eyes."
    >
      <div className="flex flex-wrap gap-2">
        {STEPS.map((s, i) => (
          <Pill key={s.label} active={step === i} onClick={() => setStep(i)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Show:</span>
        <Pill active={field === "left"} onClick={() => setField("left")}>
          Left half of the scene
        </Pill>
        <Pill active={field === "right"} onClick={() => setField("right")}>
          Right half
        </Pill>
        <Pill active={field === "both"} onClick={() => setField("both")}>
          Both
        </Pill>
      </div>
      <svg
        viewBox="0 0 640 360"
        className="mt-3 w-full"
        role="img"
        aria-label={`Visual pathway diagram at step ${step + 1} of 6, ${STEPS[step].label.slice(3)}, showing ${ariaField}. ${STEPS[step].text}`}
      >
        {/* Visual field */}
        <path d="M 40 70 A 150 55 0 0 1 190 15 L 190 70 Z" fill={C.a} opacity={0.2 * op("left") + 0.05} />
        <path d="M 190 15 A 150 55 0 0 1 340 70 L 190 70 Z" fill={C.b} opacity={0.2 * op("right") + 0.05} />
        <text x="100" y="62" fontSize="11" fill={C.a} textAnchor="middle">
          left half of scene
        </text>
        <text x="280" y="62" fontSize="11" fill={C.b} textAnchor="middle">
          right half of scene
        </text>
        <circle cx="190" cy="40" r="3" fill="currentColor" />
        {/* Light rays */}
        {[LE, RE].map((e, i) => (
          <g key={i}>
            <line x1="110" y1="55" x2={e.x} y2={e.y - 22} stroke={C.a} opacity={op("left") * 0.8} strokeWidth="1.5" />
            <line x1={e.x} y1={e.y - 22} x2={e.x + 15} y2={e.y + 16} stroke={C.a} opacity={op("left") * 0.8} strokeWidth="1.5" />
            <line x1="270" y1="55" x2={e.x} y2={e.y - 22} stroke={C.b} opacity={op("right") * 0.8} strokeWidth="1.5" />
            <line x1={e.x} y1={e.y - 22} x2={e.x - 15} y2={e.y + 16} stroke={C.b} opacity={op("right") * 0.8} strokeWidth="1.5" />
          </g>
        ))}
        {/* Brain outline, top view */}
        <path d="M 190 140 C 300 140 330 220 320 280 C 310 340 260 352 190 352 C 120 352 70 340 60 280 C 50 220 80 140 190 140 Z" fill="none" stroke={C.soft} strokeWidth="1.5" />
        <line x1="190" y1="200" x2="190" y2="352" stroke={C.grid} strokeDasharray="4 4" />
        <text x="72" y="300" fontSize="10" fill={C.soft}>
          left hemisphere
        </text>
        <text x="308" y="300" fontSize="10" fill={C.soft} textAnchor="end">
          right hemisphere
        </text>
        {/* Eyes */}
        {[LE, RE].map((e, i) => (
          <g key={i}>
            <circle cx={e.x} cy={e.y} r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx={e.x} cy={e.y - 21} rx="7" ry="3" fill="currentColor" />
            <path d={retina(e, "right")} fill="none" stroke={C.a} strokeWidth={show(1) ? 5 : 3} opacity={op("left")} />
            <path d={retina(e, "left")} fill="none" stroke={C.b} strokeWidth={show(1) ? 5 : 3} opacity={op("right")} />
          </g>
        ))}
        <text x={LE.x - 30} y={LE.y + 4} fontSize="10" fill={C.soft} textAnchor="end">
          left eye
        </text>
        <text x={RE.x + 30} y={RE.y + 4} fontSize="10" fill={C.soft}>
          right eye
        </text>
        {/* Optic nerves and crossing */}
        {show(2) && toCross.map((t, i) => flow(t.pts, t.f, `x${i}`))}
        {show(2) && (
          <text x={X.x} y={X.y + 22} fontSize="10" fill={step === 2 ? "currentColor" : C.soft} textAnchor="middle">
            fibres partly cross
          </text>
        )}
        {/* Thalamus */}
        {show(3) && (
          <g>
            <ellipse cx={LT.x} cy={LT.y} rx="16" ry="10" fill={step === 3 ? "currentColor" : C.grid} opacity={step === 3 ? 0.25 : 1} stroke={C.soft} />
            <ellipse cx={RT.x} cy={RT.y} rx="16" ry="10" fill={step === 3 ? "currentColor" : C.grid} opacity={step === 3 ? 0.25 : 1} stroke={C.soft} />
            <text x={190} y={LT.y + 4} fontSize="10" fill={C.soft} textAnchor="middle">
              thalamus
            </text>
          </g>
        )}
        {/* To V1 */}
        {show(4) && (
          <g>
            {flow([{ x: LT.x, y: LT.y + 10 }, { x: LT.x - 18, y: 285 }, { x: LV.x, y: LV.y - 10 }], "right", "lv")}
            {flow([{ x: RT.x, y: RT.y + 10 }, { x: RT.x + 18, y: 285 }, { x: RV.x, y: RV.y - 10 }], "left", "rv")}
            <path d={`M ${LV.x - 32} ${LV.y + 6} Q ${LV.x} ${LV.y - 22} ${LV.x + 34} ${LV.y + 8}`} fill="none" stroke={C.b} strokeWidth="8" opacity={op("right") * (step === 4 ? 1 : 0.6)} strokeLinecap="round" />
            <path d={`M ${RV.x - 34} ${RV.y + 8} Q ${RV.x} ${RV.y - 22} ${RV.x + 32} ${RV.y + 6}`} fill="none" stroke={C.a} strokeWidth="8" opacity={op("left") * (step === 4 ? 1 : 0.6)} strokeLinecap="round" />
            <text x="190" y="346" fontSize="10" fill={step === 4 ? "currentColor" : C.soft} textAnchor="middle">
              V1 (back of head)
            </text>
          </g>
        )}

        {/* Side view */}
        <g transform="translate(372 70)">
          <path d="M 30 120 C 20 60 80 10 150 12 C 220 14 262 60 258 120 C 255 160 230 190 190 196 C 170 214 120 222 90 200 C 50 190 34 160 30 120 Z" fill="none" stroke={C.soft} strokeWidth="1.5" />
          <circle cx="18" cy="150" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="18" y="176" fontSize="10" fill={C.soft} textAnchor="middle">
            eye
          </text>
          <text x="130" y="-4" fontSize="11" fill={C.soft} textAnchor="middle">
            side view, front to the left
          </text>
          <ellipse cx="240" cy="132" rx="16" ry="22" fill={show(4) ? C.a : C.grid} opacity={show(4) ? 0.35 : 1} />
          <text x="240" y="170" fontSize="10" fill={show(4) ? "currentColor" : C.soft} textAnchor="middle">
            V1
          </text>
          <text x="160" y="52" fontSize="10" fill={C.soft} textAnchor="middle">
            parietal lobe
          </text>
          <text x="120" y="196" fontSize="10" fill={C.soft} textAnchor="middle">
            temporal lobe
          </text>
          {show(5) && (
            <g>
              <path d="M 230 112 C 210 70 180 64 140 70" fill="none" stroke={C.good} strokeWidth="6" strokeLinecap="round" markerEnd="url(#c-vp-arrow-g)" strokeDasharray="8 6">
                <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite" />
              </path>
              <path d="M 230 150 C 200 178 160 176 108 170" fill="none" stroke={C.bad} strokeWidth="6" strokeLinecap="round" markerEnd="url(#c-vp-arrow-r)" strokeDasharray="8 6">
                <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite" />
              </path>
              <text x="180" y="96" fontSize="11" fill={C.good} textAnchor="middle">
                dorsal: where / how
              </text>
              <text x="170" y="160" fontSize="11" fill={C.bad} textAnchor="middle">
                ventral: what
              </text>
            </g>
          )}
          <defs>
            <marker id="c-vp-arrow-g" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={C.good} />
            </marker>
            <marker id="c-vp-arrow-r" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={C.bad} />
            </marker>
          </defs>
        </g>
      </svg>
      <p className="mt-2 text-sm" aria-live="polite">
        {STEPS[step].text}
      </p>
      <div className="mt-2 flex gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
          Back
        </button>
        <button type="button" className="text-accent underline underline-offset-2 disabled:opacity-40" disabled={step === STEPS.length - 1} onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
          Next step
        </button>
      </div>
    </Frame>
  );
}
