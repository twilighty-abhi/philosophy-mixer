"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

type Mode = "plain" | "grouped";
type Phase = "ready" | "showing" | "answer" | "feedback" | "done";

const START = 4;
const MAX = 12;
const W = 560;
const H = 220;
const PAD = { l: 40, r: 170, t: 14, b: 30 };

function makeDigits(n: number) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
}
function chunks(s: string) {
  const out: string[] = [];
  for (let i = 0; i < s.length; i += 3) out.push(s.slice(i, i + 3));
  return out;
}

export function DigitSpanChunking() {
  const [mode, setMode] = useState<Mode>("plain");
  const [phase, setPhase] = useState<Phase>("ready");
  const [len, setLen] = useState(START);
  const [misses, setMisses] = useState(0);
  const [target, setTarget] = useState("");
  const [display, setDisplay] = useState("");
  const [input, setInput] = useState("");
  const [lastOk, setLastOk] = useState<boolean | null>(null);
  const [span, setSpan] = useState<Record<Mode, number | null>>({ plain: null, grouped: null });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);
  useEffect(() => {
    if (phase === "answer") inputRef.current?.focus();
  }, [phase]);

  function present(n: number) {
    clearTimers();
    const d = makeDigits(n);
    setTarget(d);
    setInput("");
    setPhase("showing");
    const items = mode === "plain" ? d.split("") : chunks(d);
    let t = 300;
    items.forEach((it) => {
      timers.current.push(setTimeout(() => setDisplay(it.split("").join(" ")), t));
      const showFor = mode === "plain" ? 750 : 750 * it.length + 250;
      timers.current.push(setTimeout(() => setDisplay(""), t + showFor));
      t += showFor + 250;
    });
    timers.current.push(setTimeout(() => setPhase("answer"), t));
  }

  function submit() {
    const ok = input.replace(/\D/g, "") === target;
    setLastOk(ok);
    if (ok) {
      setMisses(0);
      if (len >= MAX) {
        setSpan((s) => ({ ...s, [mode]: len }));
        setPhase("done");
        return;
      }
      setLen((l) => l + 1);
      setPhase("feedback");
    } else if (misses + 1 >= 2) {
      setSpan((s) => ({ ...s, [mode]: len - 1 }));
      setPhase("done");
    } else {
      setMisses((m) => m + 1);
      setPhase("feedback");
    }
  }

  function switchMode(m: Mode) {
    clearTimers();
    setMode(m);
    setLen(START);
    setMisses(0);
    setDisplay("");
    setLastOk(null);
    setPhase("ready");
  }

  const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b);
  const bars: { m: Mode; label: string; colour: string }[] = [
    { m: "plain", label: "One at a time", colour: C.a },
    { m: "grouped", label: "In groups of three", colour: C.b },
  ];
  const bw = 70;
  const bx = (i: number) => PAD.l + 30 + i * (bw + 40);

  return (
    <Frame
      title="Try it: your digit span, with and without chunking"
      caption="Your own scores, not study data. A trial shows a string of digits, then asks you to type it back. Get it right and the string grows by one; miss twice at the same length and the run ends. Miller's seven was a rough figure for items; Cowan's three to five chunks applies when chunking and rehearsal are controlled, which this demo does not do."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "plain"} onClick={() => switchMode("plain")}>
          1. Digits one at a time
        </Pill>
        <Pill active={mode === "grouped"} onClick={() => switchMode("grouped")}>
          2. Digits in groups of three
        </Pill>
      </div>

      <div className="mt-3 flex min-h-40 flex-col items-center justify-center gap-3 rounded-lg border border-line p-4">
        {phase === "showing" && (
          <p className="font-mono text-4xl tracking-widest tabular-nums" aria-live="off">
            {display || " "}
          </p>
        )}
        {phase === "ready" && (
          <>
            <p className="text-sm text-muted">
              {mode === "plain"
                ? "Digits will appear one at a time. Watch, then type them back in order."
                : "This time the same kind of strings appear in groups of three. Try remembering each group as one number."}
            </p>
            <button type="button" className="rounded-lg border border-foreground px-4 py-2 text-sm" onClick={() => present(len)}>
              Start with {len} digits
            </button>
          </>
        )}
        {phase === "answer" && (
          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label className="text-sm" htmlFor="span-input">
              Type the {target.length} digits:
            </label>
            <input
              id="span-input"
              ref={inputRef}
              inputMode="numeric"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-48 rounded-lg border border-line bg-transparent px-3 py-2 font-mono tracking-widest"
            />
            <button type="submit" className="rounded-lg border border-foreground px-4 py-2 text-sm">
              Check
            </button>
          </form>
        )}
        {phase === "feedback" && (
          <>
            <p className="text-sm" aria-live="polite" style={{ color: lastOk ? C.good : C.bad }}>
              {lastOk ? "Correct." : `Not quite. It was ${target}. One more try at this length.`}
            </p>
            <button type="button" className="rounded-lg border border-foreground px-4 py-2 text-sm" onClick={() => present(len)}>
              Next: {len} digits
            </button>
          </>
        )}
        {phase === "done" && (
          <>
            <p className="text-sm" aria-live="polite">
              {lastOk === false ? `The last string was ${target}. ` : ""}Your span {mode === "plain" ? "one at a time" : "in groups"}:{" "}
              <strong>{span[mode]}</strong> digits.
            </p>
            {mode === "plain" && span.grouped === null && (
              <button type="button" className="rounded-lg border border-foreground px-4 py-2 text-sm" onClick={() => switchMode("grouped")}>
                Now try it in groups
              </button>
            )}
            <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => switchMode(mode)}>
              Run this block again
            </button>
          </>
        )}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`Your digit span: one at a time ${span.plain ?? "not yet measured"}, in groups ${span.grouped ?? "not yet measured"}. Reference lines at 7 items (Miller) and 3 to 5 chunks (Cowan).`}
      >
        {[0, 4, 8, 12].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        <rect x={PAD.l} y={y(5)} width={W - PAD.r - PAD.l} height={y(3) - y(5)} fill={C.good} opacity="0.12" />
        <text x={W - PAD.r + 8} y={y(4) + 4} fontSize="11" fill={C.good}>
          Cowan: 3 to 5 chunks
        </text>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(7)} y2={y(7)} stroke={C.soft} strokeDasharray="5 4" />
        <text x={W - PAD.r + 8} y={y(7) + 4} fontSize="11" fill={C.soft}>
          Miller: about 7 items
        </text>
        {bars.map((b, i) => {
          const v = span[b.m];
          return (
            <g key={b.m}>
              {v !== null && <rect x={bx(i)} y={y(v)} width={bw} height={H - PAD.b - y(v)} fill={b.colour} rx="3" />}
              {v !== null && (
                <text x={bx(i) + bw / 2} y={y(v) - 5} textAnchor="middle" fontSize="12" fill="currentColor">
                  {v}
                </text>
              )}
              <text x={bx(i) + bw / 2} y={H - 10} textAnchor="middle" fontSize="11" fill="currentColor">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}
