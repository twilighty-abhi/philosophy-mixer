"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// The learner spins a wheel that, as in Tversky and Kahneman (1974), can only land on 10 or 65,
// then gives an estimate. The result is shown next to the
// two group medians reported in the 1974 paper (25 for the group shown 10, 45 for the group shown 65).

const W = 640;
const LINE_H = 150;
const PAD = { l: 30, r: 30 };
const MEDIANS = { low: 25, high: 45 };

type Phase = "spin" | "spinning" | "estimate" | "result";

function Wheel({ angle, duration }: { angle: number; duration: number }) {
  const R = 90;
  const cx = 110;
  const cy = 110;
  const slices = Array.from({ length: 10 }, (_, i) => i);
  const point = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };
  return (
    <svg viewBox="0 0 220 230" className="mx-auto w-48" aria-hidden="true">
      <g
        style={{
          transform: `rotate(${angle}deg)`,
          transformOrigin: `${cx}px ${cy}px`,
          transition: duration ? `transform ${duration}ms cubic-bezier(0.15, 0.7, 0.2, 1)` : "none",
        }}
      >
        {slices.map((i) => {
          const [x1, y1] = point(i * 36, R);
          const [x2, y2] = point((i + 1) * 36, R);
          return (
            <path
              key={i}
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`}
              fill={i % 2 ? C.a : C.b}
              fillOpacity={0.35}
              stroke="currentColor"
              strokeOpacity={0.3}
            />
          );
        })}
        {Array.from({ length: 10 }, (_, i) => i * 10).map((v) => {
          const [x, y] = point((v / 100) * 360, R - 16);
          return (
            <text key={v} x={x} y={y + 4} textAnchor="middle" fontSize="12" fill="currentColor">
              {v}
            </text>
          );
        })}
        <circle cx={cx} cy={cy} r="6" fill="currentColor" />
      </g>
      <path d={`M ${cx - 8} 6 L ${cx + 8} 6 L ${cx} 22 Z`} fill={C.bad} />
    </svg>
  );
}

export function AnchoringWheel() {
  const [phase, setPhase] = useState<Phase>("spin");
  const [anchor, setAnchor] = useState<number | null>(null);
  const [angle, setAngle] = useState(0);
  const [duration, setDuration] = useState(0);
  const [text, setText] = useState("");
  const [estimate, setEstimate] = useState<number | null>(null);

  function spin() {
    const value = Math.random() < 0.5 ? 10 : 65;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = reduce ? 0 : 2600;
    // The pointer is at the top. To bring value v under it, rotate the wheel back by v% of a turn.
    const turns = Math.ceil(angle / 360) * 360 + 360 * 4;
    setDuration(ms);
    setAngle(turns - (value / 100) * 360);
    setPhase("spinning");
    window.setTimeout(() => {
      setAnchor(value);
      setPhase("estimate");
    }, ms + 100);
  }

  function submit() {
    const v = Number(text);
    if (!Number.isFinite(v) || v < 0 || v > 100 || text.trim() === "") return;
    setEstimate(v);
    setPhase("result");
  }

  function reset() {
    setPhase("spin");
    setAnchor(null);
    setText("");
    setEstimate(null);
  }

  const x = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);
  const sameMedian = anchor === 10 ? MEDIANS.low : MEDIANS.high;
  const otherMedian = anchor === 10 ? MEDIANS.high : MEDIANS.low;

  return (
    <Frame
      title="Try it: the wheel of fortune"
      caption="The wheel can only stop on 10 or 65, as in the original study. One person's answer cannot show anchoring on its own: the effect is a gap between groups. Compare your estimate with the two group medians from Tversky and Kahneman (1974)."
    >
      <div className="grid gap-4 sm:grid-cols-[12rem_1fr] sm:items-center">
        <Wheel angle={angle} duration={duration} />
        <div className="space-y-3 text-sm">
          {phase === "spin" && (
            <>
              <p>Spin the wheel. The number it lands on is random and tells you nothing about the question that follows.</p>
              <button type="button" onClick={spin} className="rounded-full border border-foreground bg-foreground px-4 py-1.5 text-background">
                Spin the wheel
              </button>
            </>
          )}
          {phase === "spinning" && <p aria-live="polite">Spinning...</p>}
          {phase === "estimate" && (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <p aria-live="polite">
                The wheel landed on <strong>{anchor}</strong>.
              </p>
              <label className="block">
                <span className="block">Your best guess: what percentage of the countries in the United Nations are African?</span>
                <span className="mt-2 flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    max={100}
                    inputMode="numeric"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-24 rounded-md border border-line bg-transparent px-2 py-1 font-mono"
                  />
                  <span>%</span>
                  <button type="submit" className="rounded-full border border-foreground bg-foreground px-4 py-1.5 text-background">
                    Submit
                  </button>
                </span>
              </label>
            </form>
          )}
          {phase === "result" && anchor !== null && estimate !== null && (
            <div className="space-y-2" aria-live="polite">
              <p>
                You saw <strong>{anchor}</strong> and estimated <strong>{estimate}%</strong>.
              </p>
              <p>
                In the original, people shown {anchor} gave a median of {sameMedian}%. People shown {anchor === 10 ? 65 : 10} gave {otherMedian}%. Your
                estimate is closer to {Math.abs(estimate - sameMedian) <= Math.abs(estimate - otherMedian) ? "the median of your own group" : "the median of the other group"}.
              </p>
              <button type="button" onClick={reset} className="text-accent underline underline-offset-2">
                Start again
              </button>
            </div>
          )}
        </div>
      </div>
      {phase === "result" && anchor !== null && estimate !== null && (
        <svg
          viewBox={`0 0 ${W} ${LINE_H}`}
          className="mt-4 w-full"
          role="img"
          aria-label={`Number line from 0 to 100. Your anchor was ${anchor} and your estimate ${estimate}. Original medians: 25 for the group shown 10, 45 for the group shown 65.`}
        >
          <line x1={x(0)} x2={x(100)} y1={80} y2={80} stroke="currentColor" strokeOpacity={0.4} />
          {[0, 20, 40, 60, 80, 100].map((v) => (
            <g key={v}>
              <line x1={x(v)} x2={x(v)} y1={76} y2={84} stroke="currentColor" strokeOpacity={0.4} />
              <text x={x(v)} y={100} textAnchor="middle" fontSize="11" fill={C.soft}>
                {v}
              </text>
            </g>
          ))}
          {[
            { v: 10, label: "anchor 10", c: C.a },
            { v: 65, label: "anchor 65", c: C.b },
          ].map((a) => (
            <g key={a.v}>
              <line x1={x(a.v)} x2={x(a.v)} y1={30} y2={80} stroke={a.c} strokeDasharray="3 3" />
              <text x={x(a.v)} y={24} textAnchor="middle" fontSize="11" fill={a.c}>
                {a.label}
              </text>
            </g>
          ))}
          <circle cx={x(MEDIANS.low)} cy={80} r="7" fill={C.a} />
          <text x={x(MEDIANS.low)} y={60} textAnchor="middle" fontSize="11" fill="currentColor">
            median 25
          </text>
          <circle cx={x(MEDIANS.high)} cy={80} r="7" fill={C.b} />
          <text x={x(MEDIANS.high)} y={60} textAnchor="middle" fontSize="11" fill="currentColor">
            median 45
          </text>
          <path d={`M ${x(estimate)} 112 l -7 12 l 14 0 Z`} fill="currentColor" />
          <text x={x(estimate)} y={140} textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">
            you: {estimate}
          </text>
        </svg>
      )}
    </Frame>
  );
}
