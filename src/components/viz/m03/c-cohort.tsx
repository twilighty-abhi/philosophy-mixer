"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A toy version of cohort-style word recognition. Letters stand in for speech
// sounds. Every word in a small made-up lexicon that matches the input so far is
// "active"; the rest drop out. The uniqueness point is where one candidate is left.
const TARGETS: { word: string; lexicon: string[] }[] = [
  {
    word: "elephant",
    lexicon: ["elephant", "elegant", "element", "elevate", "elevator", "elbow", "elder", "else", "eleven", "elf", "ego", "egg"],
  },
  {
    word: "captain",
    lexicon: ["captain", "caption", "captive", "capture", "capital", "capsule", "cap", "cat", "catalogue", "candle", "canoe", "camp"],
  },
  {
    word: "trespass",
    lexicon: ["trespass", "tress", "trestle", "trend", "tremble", "tread", "treat", "tree", "trick", "trip", "truck", "train"],
  },
];

export function CohortRecognition() {
  const [ti, setTi] = useState(0);
  const [n, setN] = useState(0);
  const t = TARGETS[ti];
  const heard = t.word.slice(0, n);
  const active = t.lexicon.filter((w) => w.startsWith(heard));
  let uniq = t.word.length;
  for (let k = 1; k <= t.word.length; k++) {
    if (t.lexicon.filter((w) => w.startsWith(t.word.slice(0, k))).length === 1) {
      uniq = k;
      break;
    }
  }

  const cols = 4;
  const W = 640;
  const rowH = 34;
  const H = Math.ceil(t.lexicon.length / cols) * rowH + 8;
  const cw = W / cols;

  return (
    <Frame
      title="Try it: words are recognised before they end"
      caption="A toy model, not data. Letters stand in for speech sounds and the word list is tiny. Real listeners also use meaning and context, which can settle a word even earlier."
    >
      <div className="flex flex-wrap gap-2">
        {TARGETS.map((x, i) => (
          <Pill
            key={x.word}
            active={ti === i}
            onClick={() => {
              setTi(i);
              setN(0);
            }}
          >
            Word {i + 1}
          </Pill>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <p className="font-mono text-xl tracking-widest" aria-live="polite">
          {t.word.split("").map((ch, i) => (
            <span key={i} style={{ color: i < n ? "currentColor" : C.grid }}>
              {i < n ? ch : "_"}
            </span>
          ))}
        </p>
        <button
          type="button"
          onClick={() => setN((v) => Math.min(t.word.length, v + 1))}
          disabled={n >= t.word.length}
          className="rounded-lg border border-foreground px-3 py-1 text-sm disabled:opacity-40"
        >
          Hear the next sound
        </button>
        <button type="button" onClick={() => setN(0)} className="text-sm text-accent underline underline-offset-2">
          Start again
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`After ${n} sounds, ${active.length} of ${t.lexicon.length} candidate words are still active: ${active.join(", ")}.`}
      >
        {t.lexicon.map((w, i) => {
          const on = w.startsWith(heard);
          const x = (i % cols) * cw + 4;
          const y = Math.floor(i / cols) * rowH + 4;
          return (
            <g key={w} style={{ transition: "opacity 300ms" }} opacity={on ? 1 : 0.25}>
              <rect x={x} y={y} width={cw - 8} height={rowH - 8} rx="6" fill="none" stroke={on ? (active.length === 1 ? C.good : C.a) : C.grid} strokeWidth={on ? 2 : 1} />
              <text x={x + (cw - 8) / 2} y={y + rowH / 2} textAnchor="middle" fontSize="14" fill="currentColor" fontFamily="monospace">
                {w}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm">
        Still in the running: <strong className="tabular-nums">{active.length}</strong> of {t.lexicon.length}.{" "}
        {n >= uniq ? (
          <span>
            Only one word fits after <strong>{uniq}</strong> of its {t.word.length} sounds. That is its <strong>uniqueness point</strong>: the rest of the word adds nothing new.
          </span>
        ) : (
          <span className="text-muted">Keep listening.</span>
        )}
      </p>
    </Frame>
  );
}
