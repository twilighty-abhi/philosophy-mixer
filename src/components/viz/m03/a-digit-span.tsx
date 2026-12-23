"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

type Mode = "plain" | "chunked";
type Phase = "idle" | "show" | "gap" | "answer" | "feedback" | "done";

const START = 4;
const MAX = 12;

// Groups of three, with a final group of four instead of a lone digit (for example 3-3-4).
function groupSizes(n: number) {
  if (n <= 4) return [n];
  const g: number[] = [];
  let left = n;
  while (left > 0) {
    if (left === 4) {
      g.push(4);
      left = 0;
    } else {
      const k = Math.min(3, left);
      g.push(k);
      left -= k;
    }
  }
  return g;
}

function units(digits: string, mode: Mode) {
  if (mode === "plain") return digits.split("");
  const out: string[] = [];
  let i = 0;
  for (const k of groupSizes(digits.length)) {
    out.push(digits.slice(i, i + k));
    i += k;
  }
  return out;
}

export function DigitSpanChunking() {
  const [mode, setMode] = useState<Mode>("plain");
  const [phase, setPhase] = useState<Phase>("idle");
  const [length, setLength] = useState(START);
  const [digits, setDigits] = useState("");
  const [unit, setUnit] = useState(0);
  const [fails, setFails] = useState(0);
  const [best, setBest] = useState(0);
  const [input, setInput] = useState("");
  const [lastOk, setLastOk] = useState(false);
  const [spans, setSpans] = useState<Partial<Record<Mode, number>>>({});

  const parts = units(digits, mode);

  useEffect(() => {
    const parts = units(digits, mode);
    if (phase === "show") {
      const ms = 1000 * parts[unit].length;
      const id = window.setTimeout(() => setPhase("gap"), ms);
      return () => window.clearTimeout(id);
    }
    if (phase === "gap") {
      const id = window.setTimeout(() => {
        if (unit + 1 >= parts.length) setPhase("answer");
        else {
          setUnit(unit + 1);
          setPhase("show");
        }
      }, mode === "chunked" ? 350 : 150);
      return () => window.clearTimeout(id);
    }
  }, [phase, unit, digits, mode]);

  function present(n: number) {
    let s = "";
    for (let i = 0; i < n; i++) {
      let d = String(Math.floor(Math.random() * 10));
      while (s.endsWith(d)) d = String(Math.floor(Math.random() * 10));
      s += d;
    }
    setDigits(s);
    setUnit(0);
    setInput("");
    setPhase("show");
  }

  function begin() {
    setLength(START);
    setFails(0);
    setBest(0);
    present(START);
  }

  function submit() {
    const ok = input.replace(/\D/g, "") === digits;
    setLastOk(ok);
    if (ok) {
      setBest(length);
      setFails(0);
      if (length >= MAX) {
        setSpans((s) => ({ ...s, [mode]: length }));
        setPhase("done");
        return;
      }
      setLength(length + 1);
    } else if (fails + 1 >= 2) {
      setSpans((s) => ({ ...s, [mode]: best }));
      setPhase("done");
      return;
    } else setFails(fails + 1);
    setPhase("feedback");
  }

  const display = phase === "show" ? parts[unit] : "";
  const busy = phase === "show" || phase === "gap";
  const pick = (m: Mode) => {
    if (busy) return;
    setMode(m);
    setPhase("idle");
  };
  const W = 640;
  const barY = (m: Mode) => (m === "plain" ? 40 : 90);

  return (
    <Frame
      title="Try it: your digit span, with and without chunking"
      caption="Your own result, not study data. Digits appear one per second; in the chunked version they come in groups (3-3-4 style) at the same pace per digit. Each correct answer adds a digit; two misses in a row ends the run. Do the plain version first, then the chunked one."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "plain"} onClick={() => pick("plain")}>
          One digit at a time
        </Pill>
        <Pill active={mode === "chunked"} onClick={() => pick("chunked")}>
          Grouped into chunks
        </Pill>
      </div>
      <div className="mt-3 flex h-28 items-center justify-center rounded-lg border border-line" aria-live="polite">
        {phase === "show" || phase === "gap" ? (
          <span className="font-mono text-5xl tracking-widest tabular-nums">{display}</span>
        ) : phase === "answer" ? (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label className="text-sm text-muted" htmlFor="digit-span-answer">
              Type the {length} digits in order
            </label>
            <input
              id="digit-span-answer"
              autoFocus
              inputMode="numeric"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-44 rounded border border-line bg-transparent px-2 py-1 font-mono"
            />
            <button type="submit" className="rounded-full border border-line px-3 py-1 text-sm">
              Check
            </button>
          </form>
        ) : phase === "feedback" ? (
          <div className="text-center text-sm">
            <p>{lastOk ? "Correct." : `Not quite: it was ${units(digits, mode).join(" ")}. One more try at this length.`}</p>
            <button type="button" className="mt-2 rounded-full border border-line px-3 py-1" onClick={() => present(length)}>
              Next: {length} digits
            </button>
          </div>
        ) : phase === "done" ? (
          <p className="text-sm">Run finished. Your span here: <strong>{spans[mode] ?? best}</strong> digits.</p>
        ) : (
          <button type="button" className="rounded-full border border-line px-4 py-1 text-sm hover:border-foreground/40" onClick={begin}>
            Start ({mode === "plain" ? "one digit at a time" : "grouped"})
          </button>
        )}
      </div>
      {phase === "done" && (
        <button type="button" className="mt-2 text-sm text-accent underline underline-offset-2" onClick={() => setPhase("idle")}>
          Run again
        </button>
      )}
      <svg viewBox={`0 0 ${W} 130`} className="mt-3 w-full" role="img" aria-label={`Your spans: one at a time ${spans.plain ?? "not run"}, grouped ${spans.chunked ?? "not run"}.`}>
        {[0, 3, 6, 9, 12].map((g) => (
          <g key={g}>
            <line x1={150 + g * 38} x2={150 + g * 38} y1={24} y2={116} stroke={C.grid} />
            <text x={150 + g * 38} y={14} textAnchor="middle" fontSize="11" fill={C.soft}>{g}</text>
          </g>
        ))}
        {(["plain", "chunked"] as Mode[]).map((m) => (
          <g key={m}>
            <text x={140} y={barY(m) + 15} textAnchor="end" fontSize="12" fill="currentColor">
              {m === "plain" ? "One at a time" : "Grouped"}
            </text>
            {spans[m] !== undefined ? (
              <>
                <rect x={150} y={barY(m)} width={Math.max(2, (spans[m] as number) * 38)} height={24} rx={3} fill={m === "plain" ? C.a : C.b} />
                <text x={156 + (spans[m] as number) * 38} y={barY(m) + 16} fontSize="12" fill="currentColor">{spans[m]}</text>
              </>
            ) : (
              <text x={156} y={barY(m) + 16} fontSize="12" fill={C.soft}>not run yet</text>
            )}
          </g>
        ))}
        <rect x={150 + 7 * 38 - 2 * 38} y={24} width={4 * 38} height={92} fill={C.good} opacity={0.08} />
        <text x={150 + 7 * 38} y={128} textAnchor="middle" fontSize="10" fill={C.soft}>Miller&apos;s &quot;seven, plus or minus two&quot;</text>
      </svg>
    </Frame>
  );
}
