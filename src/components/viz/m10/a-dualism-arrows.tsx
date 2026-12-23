"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type View = "interaction" | "epiphenomenalism" | "parallelism" | "physicalism";

const VIEWS: Record<View, { label: string; who: string; says: string; elisabeth: string; cost: string }> = {
  interaction: {
    label: "Interactionism",
    who: "Descartes",
    says: "Mind and body are two substances that act on each other. A pinprick in the body causes a feeling in the mind; a decision in the mind moves the arm.",
    elisabeth: "This is the view Elisabeth questioned in 1643. Pushing seems to need contact, and a mind with no size or place has nothing to push with. The red question marks are the crossing points no one could explain.",
    cost: "Two problems: the interaction problem, and causal closure (if every physical event already has a sufficient physical cause, the mind has nothing left to add).",
  },
  epiphenomenalism: {
    label: "Epiphenomenalism",
    who: "a form of property dualism",
    says: "The brain causes mental states, but mental states cause nothing. The feeling of deciding is real, but the arm is moved by brain events alone.",
    elisabeth: "It drops the direction Elisabeth asked about: the mind never acts on the body. Causes still cross the other way, from brain to mind.",
    cost: "If your experiences do nothing, it is hard to explain why you talk and write about them.",
  },
  parallelism: {
    label: "Parallelism and occasionalism",
    who: "Leibniz; Malebranche",
    says: "Mind and body never interact at all. They are kept in step by God, so a decision and an arm movement line up without one causing the other.",
    elisabeth: "No arrow ever crosses, so there is no crossing point to explain.",
    cost: "The price is that mind and body only seem to affect each other, and the matching depends on God.",
  },
  physicalism: {
    label: "For contrast: physicalism",
    who: "lesson 2",
    says: "There is only one box. The decision is itself a brain process, so it can move the arm the way any brain process can.",
    elisabeth: "The question does not arise: nothing non-physical has to push anything physical.",
    cost: "It must still explain why brain processes feel like anything at all (week 2).",
  },
};

const W = 640;
const H = 250;

function Arrow({ x1, y1, x2, y2, colour, dashed }: { x1: number; y1: number; x2: number; y2: number; colour: string; dashed?: boolean }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - 9 * Math.cos(a - 0.4);
  const hy = y2 - 9 * Math.sin(a - 0.4);
  const kx = x2 - 9 * Math.cos(a + 0.4);
  const ky = y2 - 9 * Math.sin(a + 0.4);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={colour} strokeWidth="2.5" strokeDasharray={dashed ? "5 5" : undefined} />
      <path d={`M${x2} ${y2} L${hx} ${hy} L${kx} ${ky} Z`} fill={colour} />
    </g>
  );
}

function Q({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" fill={C.bad} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">
        ?
      </text>
    </g>
  );
}

export function DualismArrows() {
  const [view, setView] = useState<View>("interaction");
  const v = VIEWS[view];
  // Two episodes: a pinprick leading to a feeling of pain, and a decision leading to the arm rising.
  const xL = 170;
  const xR = 470;
  const mindY = 62;
  const bodyY = 188;
  const one = view === "physicalism";

  return (
    <Frame
      title="Where does the push cross? Four answers"
      caption="A diagram of what each view claims, not data. Arrows are causes. Compare where each view lets causes cross between mind and body."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(VIEWS) as View[]).map((k) => (
          <Pill key={k} active={view === k} onClick={() => setView(k)}>
            {VIEWS[k].label}
          </Pill>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={`${v.label}: ${v.says}`}>
        {one ? (
          <rect x="40" y="30" width={W - 80} height={H - 60} rx="12" fill="none" stroke={C.a} strokeWidth="2" />
        ) : (
          <>
            <rect x="40" y="30" width={W - 80} height="64" rx="12" fill="none" stroke={C.b} strokeWidth="2" />
            <rect x="40" y="156" width={W - 80} height="64" rx="12" fill="none" stroke={C.a} strokeWidth="2" />
          </>
        )}
        <text x="52" y={one ? 50 : 48} fontSize="12" fill={C.soft}>
          {one ? "BRAIN AND BODY (one kind of thing)" : "MIND (non-physical)"}
        </text>
        {!one && (
          <text x="52" y="214" fontSize="12" fill={C.soft}>
            BODY (physical)
          </text>
        )}

        {/* Episode labels */}
        <text x={xL} y={mindY + 4} textAnchor="middle" fontSize="13" fill="currentColor">
          {one ? "pain (a brain process)" : "feeling of pain"}
        </text>
        <text x={xL} y={bodyY + 4} textAnchor="middle" fontSize="13" fill="currentColor">
          pinprick on the hand
        </text>
        <text x={xR} y={mindY + 4} textAnchor="middle" fontSize="13" fill="currentColor">
          {one ? "deciding (a brain process)" : "deciding to raise the arm"}
        </text>
        <text x={xR} y={bodyY + 4} textAnchor="middle" fontSize="13" fill="currentColor">
          arm rises
        </text>

        {view === "interaction" && (
          <>
            <Arrow x1={xL} y1={bodyY - 14} x2={xL} y2={mindY + 14} colour={C.a} />
            <Arrow x1={xR} y1={mindY + 14} x2={xR} y2={bodyY - 14} colour={C.b} />
            <Q x={xL + 22} y={(mindY + bodyY) / 2} />
            <Q x={xR + 22} y={(mindY + bodyY) / 2} />
          </>
        )}
        {view === "epiphenomenalism" && (
          <>
            <Arrow x1={xL} y1={bodyY - 14} x2={xL} y2={mindY + 14} colour={C.a} />
            <text x={xR + 100} y={bodyY + 4} textAnchor="middle" fontSize="11" fill={C.soft}>
              brain event
            </text>
            <Arrow x1={xR + 90} y1={bodyY - 12} x2={xR + 12} y2={mindY + 14} colour={C.a} />
            <Arrow x1={xR + 68} y1={bodyY} x2={xR + 38} y2={bodyY} colour={C.a} />
            <line x1={xR - 30} y1={mindY + 18} x2={xR - 30} y2={bodyY - 18} stroke={C.soft} strokeWidth="2" strokeDasharray="3 5" />
            <text x={xR - 38} y={(mindY + bodyY) / 2 + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              no effect
            </text>
          </>
        )}
        {view === "parallelism" && (
          <>
            <circle cx={W / 2} cy={(mindY + bodyY) / 2} r="18" fill="none" stroke={C.good} strokeWidth="2" />
            <text x={W / 2} y={(mindY + bodyY) / 2 + 4} textAnchor="middle" fontSize="12" fill={C.good}>
              God
            </text>
            {[xL, xR].map((x) => (
              <g key={x}>
                <line x1={x} y1={mindY + 14} x2={x} y2={bodyY - 14} stroke={C.good} strokeWidth="1.5" strokeDasharray="2 6" />
              </g>
            ))}
            <text x={W / 2} y={(mindY + bodyY) / 2 + 34} textAnchor="middle" fontSize="11" fill={C.soft}>
              kept in step, never interacting
            </text>
          </>
        )}
        {view === "physicalism" && (
          <>
            <Arrow x1={xL} y1={bodyY - 14} x2={xL} y2={mindY + 14} colour={C.a} />
            <Arrow x1={xR} y1={mindY + 14} x2={xR} y2={bodyY - 14} colour={C.a} />
          </>
        )}
      </svg>
      <div className="mt-2 space-y-2 text-sm" aria-live="polite">
        <p>
          <strong>{v.label}</strong> <span className="text-muted">({v.who})</span>. {v.says}
        </p>
        <p>
          <span className="font-medium">Elisabeth&apos;s question: </span>
          {v.elisabeth}
        </p>
        <p>
          <span className="font-medium">The cost: </span>
          <span className="text-muted">{v.cost}</span>
        </p>
      </div>
    </Frame>
  );
}
