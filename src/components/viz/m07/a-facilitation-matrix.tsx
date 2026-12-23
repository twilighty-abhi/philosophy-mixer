"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Dir = "up" | "down" | "slight" | "none";
type Cell = { dir: Dir; text: string };

// Directions of effect reported in the abstract of Bond and Titus (1983), a meta-analysis of 241
// studies with nearly 24,000 subjects. No per-cell sizes are shown because the brief gives none;
// overall, presence of others accounted for only 0.3% to 3% of the variance in a typical study.
const ROWS: { key: string; label: string; simple: Cell; complex: Cell }[] = [
  {
    key: "speed",
    label: "Speed",
    simple: { dir: "up", text: "People worked faster on simple tasks when others were present." },
    complex: { dir: "down", text: "People worked more slowly on complex tasks when others were present." },
  },
  {
    key: "accuracy",
    label: "Accuracy",
    simple: {
      dir: "slight",
      text: "Accuracy on simple tasks was only slightly better, and this small gain could disappear if unpublished null results were counted.",
    },
    complex: { dir: "down", text: "Accuracy on complex tasks was worse when others were present." },
  },
  {
    key: "arousal",
    label: "Body arousal",
    simple: { dir: "none", text: "Physiological arousal rose only on complex tasks, not on simple ones." },
    complex: { dir: "up", text: "Physiological arousal rose on complex tasks when others were present." },
  },
];

const W = 640;
const H = 250;
const PAD = { l: 120, t: 40 };
const CW = (W - PAD.l - 10) / 2;
const RH = (H - PAD.t - 10) / ROWS.length;

function Arrow({ dir, cx, cy }: { dir: Dir; cx: number; cy: number }) {
  if (dir === "none") {
    return <line x1={cx - 16} x2={cx + 16} y1={cy} y2={cy} stroke={C.soft} strokeWidth="4" strokeLinecap="round" />;
  }
  const up = dir !== "down";
  const len = dir === "slight" ? 12 : 22;
  const colour = dir === "down" ? C.bad : dir === "slight" ? C.soft : C.good;
  const tip = up ? cy - len : cy + len;
  const tail = up ? cy + len : cy - len;
  const wing = up ? tip + 9 : tip - 9;
  return (
    <g stroke={colour} strokeWidth="4" strokeLinecap="round" fill="none">
      <line x1={cx} x2={cx} y1={tail} y2={tip} />
      <polyline points={`${cx - 9},${wing} ${cx},${tip} ${cx + 9},${wing}`} />
    </g>
  );
}

const WORD: Record<Dir, string> = { up: "goes up", down: "goes down", slight: "slightly up, not reliable", none: "no change found" };

export function FacilitationMatrix() {
  const [sel, setSel] = useState<{ row: number; col: "simple" | "complex" }>({ row: 0, col: "simple" });
  const cell = ROWS[sel.row][sel.col];

  return (
    <Frame
      title="What an audience does, by task (Bond and Titus 1983)"
      caption="Directions of effect from a meta-analysis of 241 studies with nearly 24,000 people. Arrows show direction only. All these effects were small: the presence of others accounted for between 0.3% and 3% of the variation in performance in a typical experiment."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={`Effects of others' presence. ${ROWS.map((r) => `${r.label}: simple task ${WORD[r.simple.dir]}, complex task ${WORD[r.complex.dir]}`).join(". ")}. Selected: ${ROWS[sel.row].label} on a ${sel.col} task.`}
      >
        {(["simple", "complex"] as const).map((col, ci) => (
          <text key={col} x={PAD.l + ci * CW + CW / 2} y={24} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
            {col === "simple" ? "Simple or well-learned task" : "Complex or new task"}
          </text>
        ))}
        {ROWS.map((r, ri) => (
          <g key={r.key}>
            <text x={PAD.l - 12} y={PAD.t + ri * RH + RH / 2 + 4} textAnchor="end" fontSize="13" fill="currentColor">
              {r.label}
            </text>
            {(["simple", "complex"] as const).map((col, ci) => {
              const on = sel.row === ri && sel.col === col;
              const x0 = PAD.l + ci * CW;
              const y0 = PAD.t + ri * RH;
              return (
                <g key={col} style={{ cursor: "pointer" }} onClick={() => setSel({ row: ri, col })}>
                  <rect x={x0 + 4} y={y0 + 4} width={CW - 8} height={RH - 8} rx="6" fill={on ? C.grid : "transparent"} stroke={on ? "currentColor" : C.grid} />
                  <Arrow dir={r[col].dir} cx={x0 + CW / 2} cy={y0 + RH / 2} />
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 text-sm">
        {ROWS.map((r, ri) =>
          (["simple", "complex"] as const).map((col) => (
            <button
              key={`${r.key}-${col}`}
              type="button"
              aria-pressed={sel.row === ri && sel.col === col}
              onClick={() => setSel({ row: ri, col })}
              className={`rounded-full border px-3 py-1 ${sel.row === ri && sel.col === col ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
            >
              {r.label}, {col}
            </button>
          )),
        )}
      </div>
      <p className="mt-3 text-sm">
        <strong>
          {ROWS[sel.row].label}, {sel.col} task:
        </strong>{" "}
        {cell.text}
      </p>
    </Frame>
  );
}
