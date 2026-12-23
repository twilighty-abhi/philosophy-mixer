"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 220;
const HX = 330; // hinge
const HY = 180;
const L = 110; // screen length
const BOX = { d: 34, w: 46, h: 52 }; // distance from hinge, width, height
const STOP = 180 - (Math.atan2(BOX.h, BOX.d) * 180) / Math.PI;

type Step = { key: string; label: string; target: number; box: "none" | "real" | "removed"; text: string };

const STEPS: Step[] = [
  {
    key: "hab",
    label: "1. Habituation",
    target: 180,
    box: "none",
    text: "The baby watches a screen swing back and forth like a drawbridge, again and again, until her looking time drops. Nothing is behind it.",
  },
  {
    key: "box",
    label: "2. A box goes behind",
    target: 0,
    box: "real",
    text: "With the screen lying flat, a box is placed behind it, where the baby can see it. When the screen rises, it will hide the box from her view.",
  },
  {
    key: "possible",
    label: "3. Possible test",
    target: STOP,
    box: "real",
    text: "The screen rises, hides the box, and stops where the box would block it. This is what should happen if the box still exists.",
  },
  {
    key: "impossible",
    label: "4. Impossible test",
    target: 180,
    box: "removed",
    text: "The screen swings all the way down, through the space the box should fill. The experimenters had secretly removed the box. Physically, this should be impossible.",
  },
  {
    key: "result",
    label: "5. The result",
    target: 0,
    box: "real",
    text: "Babies looked longer at the impossible event. Now choose how to read that.",
  },
];

function useSwing(target: number, playing: boolean) {
  const [angle, setAngle] = useState(0);
  const t0 = useRef<number | null>(null);
  useEffect(() => {
    t0.current = null;
    if (!playing) return;
    if (target === 0) {
      const id = requestAnimationFrame(() => setAngle(0));
      return () => cancelAnimationFrame(id);
    }
    let id = 0;
    const period = 3200 * (target / 180) + 1200;
    const tick = (now: number) => {
      if (t0.current === null) t0.current = now;
      const p = ((now - t0.current) % period) / period;
      // rise for 40%, hold 20%, fall for 40%
      const e = p < 0.4 ? p / 0.4 : p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
      setAngle(target * (0.5 - 0.5 * Math.cos(Math.PI * e)));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target, playing]);
  return angle;
}

export function VoeRotatingScreen() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reading, setReading] = useState<"rich" | "lean" | null>(null);
  const s = STEPS[step];
  const angle = useSwing(s.target, playing);
  const rad = (angle * Math.PI) / 180;
  const tipX = HX - L * Math.cos(rad);
  const tipY = HY - L * Math.sin(rad);
  const boxX = HX + BOX.d;

  return (
    <Frame
      title="Step through it: the rotating-screen experiment"
      caption="A simplified side view of the violation-of-expectation design used by Baillargeon, Spelke and Wasserman (1985). The looking-time bars in the last step are illustrative, not the study's numbers, which the course could not confirm."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Experiment step">
        {STEPS.map((st, i) => (
          <Pill key={st.key} active={i === step} onClick={() => {
              setStep(i);
              setPlaying(true);
            }}>
            {st.label}
          </Pill>
        ))}
      </div>
      {s.key !== "result" ? (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-3 w-full"
          role="img"
          aria-label={`${s.label}. Side view: a screen hinged on the floor, currently at ${Math.round(angle)} degrees. ${s.box === "none" ? "No box." : s.box === "real" ? "A box stands behind the screen." : "The box has been secretly removed."}`}
        >
          <line x1={40} x2={W - 40} y1={HY} y2={HY} stroke={C.soft} strokeWidth="2" />
          {/* the baby's eye, far left */}
          <circle cx={60} cy={HY - 50} r={14} fill="none" stroke={C.soft} strokeWidth="2" />
          <circle cx={66} cy={HY - 50} r={4} fill="currentColor" />
          <text x={60} y={HY - 72} textAnchor="middle" fontSize="11" fill={C.soft}>
            baby
          </text>
          {s.box !== "none" && (
            <rect
              x={boxX}
              y={HY - BOX.h}
              width={BOX.w}
              height={BOX.h}
              rx="3"
              fill={s.box === "real" ? C.b : "none"}
              stroke={C.b}
              strokeDasharray={s.box === "removed" ? "5 4" : undefined}
              opacity={s.box === "real" ? 0.85 : 0.7}
            />
          )}
          {s.box === "removed" && (
            <text x={boxX + BOX.w / 2} y={HY - BOX.h - 8} textAnchor="middle" fontSize="11" fill={C.b}>
              secretly removed
            </text>
          )}
          <line x1={HX} y1={HY} x2={tipX} y2={tipY} stroke={C.a} strokeWidth="8" strokeLinecap="round" />
          <circle cx={HX} cy={HY} r={5} fill={C.a} />
          <text x={HX} y={HY + 22} textAnchor="middle" fontSize="11" fill={C.soft}>
            hinge
          </text>
        </svg>
      ) : (
        <div className="mt-3">
          <svg viewBox="0 0 640 170" className="w-full" role="img" aria-label="Illustrative looking times: the impossible event is looked at longer than the possible event.">
            {[
              { label: "Possible test", v: 0.45, c: C.a },
              { label: "Impossible test", v: 0.8, c: C.b },
            ].map((b, i) => (
              <g key={b.label}>
                <text x={150} y={52 + i * 60} textAnchor="end" fontSize="13" fill="currentColor">
                  {b.label}
                </text>
                <rect x={162} y={34 + i * 60} width={b.v * 420} height={28} rx="4" fill={b.c} />
              </g>
            ))}
            <text x={162} y={160} fontSize="11" fill={C.soft}>
              longer looking →
            </text>
          </svg>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill active={reading === "rich"} onClick={() => setReading("rich")}>
              Rich reading
            </Pill>
            <Pill active={reading === "lean"} onClick={() => setReading("lean")}>
              Lean reading
            </Pill>
          </div>
          {reading && (
            <p className="mt-2 rounded-lg border border-line p-3 text-sm" aria-live="polite">
              {reading === "rich"
                ? "The baby knew the box was still there behind the screen, so the screen passing through it surprised her. On this reading, five-month-olds already have some idea that hidden objects go on existing, much earlier than Piaget thought."
                : "The baby was reacting to how familiar or new each test event looked compared with what she saw during habituation, not to whether it was possible. When Bogartz, Shinskey and Schilling re-ran the design with 36 and then 52 babies, looking times followed familiarity and novelty in just this way."}
            </p>
          )}
        </div>
      )}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p aria-live="polite">{s.text}</p>
        {s.key !== "result" && s.target !== 0 && (
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPlaying((p) => !p)}>
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>
    </Frame>
  );
}
