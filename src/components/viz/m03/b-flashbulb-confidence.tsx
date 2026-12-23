"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 270;
const PAD = { l: 60, r: 20, t: 20, b: 44 };

// Schematic only. The shapes follow the pattern Talarico and Rubin (2003) reported
// (consistency fell similarly for both memory types; confidence and vividness stayed
// high only for the flashbulb memory). The heights are not their data.
const WEEKS = [0, 1, 6, 32];
const POS = [0, 0.18, 0.45, 1]; // spacing on the axis, not to scale
const consistency = [1, 0.82, 0.7, 0.55];
const confidenceFlash = [1, 0.95, 0.93, 0.92];
const confidenceDaily = [1, 0.82, 0.7, 0.55];

type Show = "everyday" | "flashbulb";

export function FlashbulbConfidence() {
  const [show, setShow] = useState<Show>("everyday");
  const x = (p: number) => PAD.l + p * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b) * 0.9;
  const line = (vals: number[]) => vals.map((v, i) => `${x(POS[i])},${y(v)}`).join(" ");
  const conf = show === "flashbulb" ? confidenceFlash : confidenceDaily;

  return (
    <Frame
      title="Flashbulb memories: confidence without extra accuracy"
      caption="A schematic of the pattern Talarico and Rubin (2003) reported for 54 students tested after 1, 6 or 32 weeks, not their data. The time axis is not to scale."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={show === "everyday"} onClick={() => setShow("everyday")}>
          Everyday memory
        </Pill>
        <Pill active={show === "flashbulb"} onClick={() => setShow("flashbulb")}>
          Flashbulb memory (hearing the news)
        </Pill>
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-sm">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.a }} /> Consistency with first report
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-1 w-5" style={{ background: C.b }} /> Confidence and vividness
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={
          show === "flashbulb"
            ? "Flashbulb memory: consistency falls over 32 weeks while confidence and vividness stay high."
            : "Everyday memory: consistency and confidence both fall over 32 weeks."
        }
      >
        <line x1={PAD.l} x2={W - PAD.r} y1={H - PAD.b} y2={H - PAD.b} stroke={C.grid} />
        <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
        <text x={PAD.l - 8} y={y(1) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
          high
        </text>
        <text x={PAD.l - 8} y={H - PAD.b - 4} textAnchor="end" fontSize="11" fill={C.soft}>
          low
        </text>
        {WEEKS.map((w, i) => (
          <text key={w} x={x(POS[i])} y={H - PAD.b + 18} textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"} fontSize="11" fill={C.soft}>
            {w === 0 ? "day after" : `${w} wk`}
          </text>
        ))}
        <polyline fill="none" stroke={C.a} strokeWidth="2.5" points={line(consistency)} />
        <polyline fill="none" stroke={C.b} strokeWidth="2.5" strokeDasharray={show === "everyday" ? "6 4" : undefined} points={line(conf)} style={{ transition: "all 400ms" }} />
        {show === "flashbulb" && (
          <g>
            <line x1={x(1) - 6} x2={x(1) - 6} y1={y(confidenceFlash[3])} y2={y(consistency[3])} stroke={C.bad} strokeWidth="1.5" />
            <text x={x(1) - 12} y={(y(confidenceFlash[3]) + y(consistency[3])) / 2 + 4} textAnchor="end" fontSize="12" fill={C.bad}>
              the gap
            </text>
          </g>
        )}
      </svg>
      <p className="mt-2 text-sm">
        {show === "everyday"
          ? "For an ordinary event, people's accounts drift and their confidence drops along with them. Feeling and fact move together. Now switch to the flashbulb memory."
          : "The blue line is the same: flashbulb accounts drifted about as much as everyday ones. What changed is the orange line. Confidence stayed high, so a gap opened between how sure people felt and how consistent they were."}
      </p>
    </Frame>
  );
}
