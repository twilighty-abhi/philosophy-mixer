"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// The self-determination theory continuum, from no motivation to intrinsic.
const TYPES = [
  { name: "Amotivation", reason: "I don't really know why I do it. I have no real intention.", group: "None", note: "No intent to act at all." },
  { name: "External", reason: "To get a reward or avoid a punishment or telling-off.", group: "Controlled", note: "Driven by outside rewards and punishments." },
  { name: "Introjected", reason: "Because I'd feel guilty or ashamed if I didn't, or to feel proud.", group: "Controlled", note: "The pressure has moved inside you, as guilt, pride or ego." },
  { name: "Identified", reason: "Because I personally value what it gets me.", group: "Autonomous", note: "Still done for an outcome, but one you endorse." },
  { name: "Integrated", reason: "Because it fits who I am and what else I care about.", group: "Autonomous", note: "The value has become part of your sense of self." },
  { name: "Intrinsic", reason: "Because I enjoy the activity itself.", group: "Autonomous", note: "Done for its own interest and satisfaction." },
];

export function SdtContinuum() {
  const [activity, setActivity] = useState("");
  const [pick, setPick] = useState<number | null>(null);
  const W = 640;
  const H = 120;
  const L = 50;
  const R = W - 50;
  const xAt = (i: number) => L + (i / (TYPES.length - 1)) * (R - L);
  const label = activity.trim() || "this activity";
  const t = pick === null ? null : TYPES[pick];

  return (
    <Frame
      title="Try it: where does your reason sit on the continuum?"
      caption="A teaching aid based on the continuum described by Ryan and Deci, not a validated questionnaire. Most real activities mix several reasons; pick the one that is strongest for you."
    >
      <label className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">An activity from your life:</span>
        <input
          type="text"
          value={activity}
          maxLength={40}
          placeholder="for example, going to the gym"
          onChange={(e) => setActivity(e.target.value)}
          className="min-w-56 flex-1 rounded-md border border-line bg-transparent px-2 py-1"
        />
      </label>
      <fieldset className="mt-3">
        <legend className="text-sm text-muted">Why do you do {label}? Pick the main reason.</legend>
        <div className="mt-2 grid gap-2">
          {TYPES.map((ty, i) => (
            <label key={ty.name} className="flex items-start gap-2 text-sm">
              <input type="radio" name="b-sdt-reason" checked={pick === i} onChange={() => setPick(i)} className="mt-1" />
              <span>{ty.reason}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={t ? `Your reason for ${label} is ${t.name} motivation, on the ${t.group.toLowerCase()} part of the continuum.` : "The motivation continuum from amotivation to intrinsic motivation. No reason picked yet."}
      >
        <rect x={xAt(0.5)} y={34} width={xAt(2.5) - xAt(0.5)} height={8} fill={C.b} opacity={0.5} rx={4} />
        <rect x={xAt(2.5)} y={34} width={xAt(5) - xAt(2.5)} height={8} fill={C.good} opacity={0.5} rx={4} />
        <text x={(xAt(0.5) + xAt(2.5)) / 2} y={24} textAnchor="middle" fontSize="12" fill={C.b}>
          controlled
        </text>
        <text x={(xAt(2.5) + xAt(5)) / 2} y={24} textAnchor="middle" fontSize="12" fill={C.good}>
          autonomous
        </text>
        <line x1={L} x2={R} y1={38} y2={38} stroke={C.soft} />
        {TYPES.map((ty, i) => (
          <g key={ty.name}>
            <circle cx={xAt(i)} cy={38} r={pick === i ? 10 : 5} fill={pick === i ? C.a : "currentColor"} opacity={pick === i ? 1 : 0.5} />
            <text x={xAt(i)} y={68} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={pick === i ? 700 : 400}>
              {ty.name}
            </text>
          </g>
        ))}
        <text x={L} y={100} fontSize="11" fill={C.soft}>
          extrinsic types run from External to Integrated
        </text>
        <text x={R} y={100} textAnchor="end" fontSize="11" fill={C.soft}>
          more internalised →
        </text>
      </svg>
      <p className="mt-1 text-sm" aria-live="polite">
        {t ? (
          <>
            <strong>{t.name}.</strong> {t.note}{" "}
            {t.group === "Controlled"
              ? "The theory predicts this kind of motivation is harder to sustain."
              : t.group === "Autonomous"
                ? "The theory predicts this kind of motivation lasts longer."
                : "There is nothing here yet to sustain."}
          </>
        ) : (
          "Pick a reason to place it on the line."
        )}
      </p>
    </Frame>
  );
}
