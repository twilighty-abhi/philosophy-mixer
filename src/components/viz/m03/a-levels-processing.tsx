"use client";

import { useEffect, useState } from "react";
import { C, Frame } from "../shared";

const WORDS = ["flower", "rubbish", "beach", "wasp", "cake", "mud", "music", "dentist", "puppy", "smoke", "honey", "storm", "gift", "nail", "sunset", "rust"];
const PAUSE = 20;

type Kind = "shallow" | "deep";
type Trial = { word: string; kind: Kind; caps: boolean };
type Phase = "idle" | "study" | "pause" | "recall" | "done";

export function LevelsOfProcessingDemo() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [trials, setTrials] = useState<Trial[]>([]);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(PAUSE);
  const [input, setInput] = useState("");
  const [recalled, setRecalled] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (phase !== "pause") return;
    const id = window.setTimeout(() => {
      if (left <= 1) setPhase("recall");
      else setLeft(left - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [phase, left]);

  function begin() {
    const kinds: Kind[] = WORDS.map((_, k) => (k % 2 === 0 ? "shallow" : "deep"));
    for (let k = kinds.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [kinds[k], kinds[j]] = [kinds[j], kinds[k]];
    }
    const order = [...WORDS];
    for (let k = order.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [order[k], order[j]] = [order[j], order[k]];
    }
    setTrials(order.map((w, k) => ({ word: w, kind: kinds[k], caps: Math.random() < 0.5 })));
    setI(0);
    setInput("");
    setRecalled(new Set());
    setLeft(PAUSE);
    setPhase("study");
  }

  function answer() {
    if (i + 1 >= trials.length) setPhase("pause");
    else setI(i + 1);
  }

  function submit() {
    setRecalled(new Set(input.toLowerCase().split(/[^a-z]+/).filter(Boolean)));
    setPhase("done");
  }

  const t = trials[i];
  const rate = (k: Kind) => {
    const set = trials.filter((x) => x.kind === k);
    return set.length ? set.filter((x) => recalled.has(x.word)).length / set.length : 0;
  };
  const shallow = rate("shallow");
  const deep = rate("deep");

  return (
    <Frame
      title="Try it: sixteen quick questions"
      caption="Your own result from 16 words, so it will be noisy. In the classic finding, words judged for meaning are remembered better than words judged for appearance."
    >
      <div className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-lg border border-line p-4 text-center" aria-live="polite">
        {phase === "idle" && (
          <>
            <p className="text-sm text-muted">You will see 16 words, one at a time, each with a quick yes-or-no question. Answer as fast as you comfortably can.</p>
            <button type="button" className="rounded-full border border-line px-4 py-1 text-sm hover:border-foreground/40" onClick={begin}>
              Start
            </button>
          </>
        )}
        {phase === "study" && t && (
          <>
            <p className="text-sm text-muted">
              Word {i + 1} of {trials.length}
            </p>
            <p className="text-4xl font-semibold">{t.caps ? t.word.toUpperCase() : t.word}</p>
            <p className="text-sm">{t.kind === "shallow" ? "Is this word written in capital letters?" : "Is this a pleasant thing?"}</p>
            <div className="flex gap-3">
              <button type="button" className="rounded-full border border-line px-4 py-1 text-sm" onClick={answer}>
                Yes
              </button>
              <button type="button" className="rounded-full border border-line px-4 py-1 text-sm" onClick={answer}>
                No
              </button>
            </div>
          </>
        )}
        {phase === "pause" && (
          <>
            <p className="text-sm">Short break. Count backwards from 100 in threes, out loud, until the timer ends.</p>
            <p className="text-3xl tabular-nums">{left}</p>
            <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => setPhase("recall")}>
              Skip the break
            </button>
          </>
        )}
        {phase === "recall" && (
          <form
            className="flex w-full flex-col items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label htmlFor="lop-recall" className="text-sm">
              Surprise: type every word from the list that you can remember, in any order.
            </label>
            <textarea
              id="lop-recall"
              autoFocus
              rows={3}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full max-w-md rounded border border-line bg-transparent px-2 py-1"
            />
            <button type="submit" className="rounded-full border border-line px-3 py-1 text-sm">
              Show my result
            </button>
          </form>
        )}
        {phase === "done" && (
          <button type="button" className="text-sm text-accent underline underline-offset-2" onClick={() => setPhase("idle")}>
            Try again
          </button>
        )}
      </div>
      {phase === "done" && (
        <>
          <svg viewBox="0 0 640 130" className="mt-3 w-full" role="img" aria-label={`You recalled ${Math.round(shallow * 100)}% of words judged for appearance and ${Math.round(deep * 100)}% of words judged for meaning.`}>
            {[0, 0.5, 1].map((g) => (
              <g key={g}>
                <line x1={210 + g * 400} x2={210 + g * 400} y1={10} y2={110} stroke={C.grid} />
                <text x={210 + g * 400} y={125} textAnchor="middle" fontSize="11" fill={C.soft}>{g * 100}%</text>
              </g>
            ))}
            <text x={200} y={40} textAnchor="end" fontSize="12" fill="currentColor">Appearance (capitals?)</text>
            <rect x={210} y={22} width={Math.max(2, shallow * 400)} height={28} rx={3} fill={C.b} />
            <text x={216 + shallow * 400} y={41} fontSize="12" fill="currentColor">{Math.round(shallow * 100)}%</text>
            <text x={200} y={88} textAnchor="end" fontSize="12" fill="currentColor">Meaning (pleasant?)</text>
            <rect x={210} y={70} width={Math.max(2, deep * 400)} height={28} rx={3} fill={C.a} />
            <text x={216 + deep * 400} y={89} fontSize="12" fill="currentColor">{Math.round(deep * 100)}%</text>
          </svg>
          <p className="mt-1 text-sm text-muted">
            Judged for meaning: {trials.filter((x) => x.kind === "deep").map((x) => x.word).join(", ")}. Judged for appearance: {trials.filter((x) => x.kind === "shallow").map((x) => x.word).join(", ")}.
          </p>
        </>
      )}
    </Frame>
  );
}
