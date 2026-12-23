"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Mode = "prob" | "freq";

const TEXT: Record<Mode, string> = {
  prob: "The probability that a woman of this age has breast cancer is 1%. If she has breast cancer, the probability that the mammogram is positive is 90%. If she does not have breast cancer, the probability that the mammogram is still positive is 9%. A woman has a positive mammogram. What is the probability that she has breast cancer?",
  freq: "Think of 1,000 women of this age. 10 of them have breast cancer. Of these 10, 9 have a positive mammogram. Of the 990 women without breast cancer, 89 still have a positive mammogram. A woman has a positive mammogram. How many of the women with a positive mammogram actually have breast cancer?",
};

const W = 640;
const H = 230;

function Node({ x, y, n, label, hi }: { x: number; y: number; n: string; label: string; hi?: string }) {
  return (
    <g>
      <rect x={x - 62} y={y - 22} width={124} height={44} rx={8} fill="none" stroke={hi ?? C.soft} strokeWidth={hi ? 2.5 : 1.5} />
      <text x={x} y={y - 3} textAnchor="middle" fontSize="15" fontWeight="600" fill={hi ?? "currentColor"}>
        {n}
      </text>
      <text x={x} y={y + 14} textAnchor="middle" fontSize="10.5" fill={C.soft}>
        {label}
      </text>
    </g>
  );
}

function Tree() {
  const edge = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1 + 22} x2={x2} y2={y2 - 22} stroke={C.soft} />;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mt-3 w-full"
      role="img"
      aria-label="Frequency tree. 1,000 women split into 10 with cancer and 990 without. Of the 10, 9 test positive and 1 negative. Of the 990, 89 test positive and 901 negative. 9 of the 98 positives have cancer."
    >
      {edge(320, 30, 170, 110)}
      {edge(320, 30, 470, 110)}
      {edge(170, 110, 90, 195)}
      {edge(170, 110, 250, 195)}
      {edge(470, 110, 390, 195)}
      {edge(470, 110, 550, 195)}
      <Node x={320} y={30} n="1,000" label="women" />
      <Node x={170} y={110} n="10" label="have cancer" />
      <Node x={470} y={110} n="990" label="no cancer" />
      <Node x={90} y={195} n="9" label="test positive" hi={C.a} />
      <Node x={250} y={195} n="1" label="test negative" />
      <Node x={390} y={195} n="89" label="test positive" hi={C.b} />
      <Node x={550} y={195} n="901" label="test negative" />
    </svg>
  );
}

/** The mammography problem in two formats, from Gigerenzer and colleagues (2007). The learner answers each. */
export function FrequencyFormatQuiz({ title = "Try it: the same problem, two ways" }: { title?: string }) {
  const [mode, setMode] = useState<Mode>("prob");
  const [draft, setDraft] = useState<Record<Mode, string>>({ prob: "", freq: "" });
  const [answer, setAnswer] = useState<Record<Mode, number | null>>({ prob: null, freq: null });
  const done = answer[mode] !== null;
  const correct = (9 / 98) * 100;

  const verdict = (v: number) => (Math.abs(v - correct) <= 3 ? "close to the right answer" : v > 50 ? "far too high, like most doctors in the study" : "not quite");

  return (
    <Frame
      title={title}
      caption="The numbers follow the mammography example in Gigerenzer and colleagues (2007); the wording here is our own. Answer version A first, then version B. Only the format changes: the numbers describe exactly the same women."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "prob"} onClick={() => setMode("prob")}>
          Version A: probabilities
        </Pill>
        <Pill active={mode === "freq"} onClick={() => setMode("freq")}>
          Version B: natural frequencies
        </Pill>
      </div>
      <p className="mt-3 rounded-lg border border-line p-3 text-sm leading-relaxed">{TEXT[mode]}</p>
      <form
        className="mt-3 flex flex-wrap items-center gap-3 text-sm"
        onSubmit={(e) => {
          e.preventDefault();
          const v = Number(draft[mode]);
          if (draft[mode].trim() === "" || Number.isNaN(v) || v < 0 || v > 100) return;
          setAnswer((a) => ({ ...a, [mode]: v }));
        }}
      >
        <label className="flex items-center gap-2">
          <span className="text-muted">Your answer, as a percentage</span>
          <input
            type="number"
            min={0}
            max={100}
            step="any"
            value={draft[mode]}
            onChange={(e) => setDraft((d) => ({ ...d, [mode]: e.target.value }))}
            className="w-24 rounded border border-line bg-transparent px-2 py-1 font-mono"
          />
        </label>
        <button type="submit" className="rounded-full border border-line px-3 py-1 hover:border-foreground/40">
          Check
        </button>
      </form>
      {done && (
        <div className="mt-3 text-sm">
          <p>
            You said <strong className="tabular-nums">{answer[mode]}%</strong>: {verdict(answer[mode] as number)}. The answer is{" "}
            <strong>9 of 98, about 9%</strong>, roughly 1 in 10.
          </p>
          {mode === "prob" ? (
            <p className="mt-2 font-mono text-xs leading-relaxed">
              (0.01 × 0.90) ÷ (0.01 × 0.90 + 0.99 × 0.09) = 0.009 ÷ 0.0981 ≈ 0.09
            </p>
          ) : (
            <Tree />
          )}
        </div>
      )}
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        {(["prob", "freq"] as Mode[]).map((m) => (
          <div key={m} className="rounded-lg border border-line p-2">
            <div className="text-muted">{m === "prob" ? "Version A" : "Version B"}</div>
            <div className="font-mono tabular-nums">{answer[m] === null ? "not answered" : `${answer[m]}%`}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
