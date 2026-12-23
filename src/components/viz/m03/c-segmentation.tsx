"use client";

import { useMemo, useState } from "react";
import { C, Frame, Slider, rng } from "../shared";

// A made-up artificial language in the style of infant statistical-learning
// studies: four three-syllable "words" strung together in random order with no
// pauses. Transitional probability P(next | current) is computed from the stream.
const WORDS = [
  ["pa", "bi", "ku"],
  ["ti", "bu", "do"],
  ["go", "la", "tu"],
  ["da", "ro", "pi"],
];

function makeStream(nWords: number, seed: number) {
  const rand = rng(seed);
  const order: number[] = [];
  for (let i = 0; i < nWords; i++) {
    let w = Math.floor(rand() * WORDS.length);
    if (order.length && w === order[order.length - 1]) w = (w + 1 + Math.floor(rand() * (WORDS.length - 1))) % WORDS.length;
    order.push(w);
  }
  const syl: { s: string; end: boolean }[] = [];
  for (const w of order) WORDS[w].forEach((s, i) => syl.push({ s, end: i === 2 }));
  return syl;
}

function tps(syl: { s: string }[]) {
  const pair = new Map<string, number>();
  const first = new Map<string, number>();
  for (let i = 0; i < syl.length - 1; i++) {
    const a = syl[i].s;
    const k = `${a}|${syl[i + 1].s}`;
    pair.set(k, (pair.get(k) ?? 0) + 1);
    first.set(a, (first.get(a) ?? 0) + 1);
  }
  return (a: string, b: string) => {
    const f = first.get(a) ?? 0;
    return f ? (pair.get(`${a}|${b}`) ?? 0) / f : 0;
  };
}

const TEST = [
  { a: "golatu", b: "tutibu", word: 0 },
  { a: "kudaro", b: "tibudo", word: 1 },
  { a: "daropi", b: "pigola", word: 0 },
];

export function StatisticalSegmentation() {
  const [n, setN] = useState(12);
  const [show, setShow] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(TEST.map(() => null));
  const stream = useMemo(() => makeStream(n, 7), [n]);
  const tp = useMemo(() => tps(stream), [stream]);

  const shown = stream.slice(0, 24);
  const W = 640;
  const H = 200;
  const PAD = { l: 40, r: 10, t: 14, b: 40 };
  const step = (W - PAD.l - PAD.r) / (shown.length - 1);
  const y = (v: number) => PAD.t + (1 - v) * (H - PAD.t - PAD.b);
  const vals = shown.slice(0, -1).map((s, i) => tp(s.s, shown[i + 1].s));
  const within = vals.filter((_, i) => !shown[i].end);
  const across = vals.filter((_, i) => shown[i].end);
  const mean = (a: number[]) => (a.length ? a.reduce((x, z) => x + z, 0) / a.length : 0);

  return (
    <Frame
      title="Be the infant: find the words in a stream with no gaps"
      caption="A made-up language built for this demo, not the stimuli from a real study. Inside a word, one syllable always predicts the next; across a word boundary, the next syllable could start any of the other words. Infants in Saffran, Aslin and Newport (1996) picked up this kind of difference after 2 minutes of listening."
    >
      <p className="text-sm text-muted">Here is the start of the stream. There are no pauses and no stress cues: only the order of the syllables.</p>
      <p className="mt-2 break-all rounded-lg border border-line px-3 py-2 font-mono text-sm leading-relaxed">
        {stream.slice(0, 36).map((s, i) => (
          <span key={i} style={{ color: show && s.end ? C.bad : undefined }}>
            {s.s}
            {show && s.end ? " " : ""}
          </span>
        ))}
        …
      </p>
      <div className="mt-3 space-y-2 text-sm">
        <p>Before looking at any statistics, which of each pair sounds more like a word of this language?</p>
        {TEST.map((t, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2">
            {[t.a, t.b].map((opt, j) => {
              const picked = answers[i] === j;
              const right = j === t.word;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={picked}
                  onClick={() => setAnswers((a) => a.map((v, k) => (k === i ? j : v)))}
                  className="rounded-lg border px-3 py-1 font-mono"
                  style={{ borderColor: picked ? (right ? C.good : C.bad) : undefined }}
                >
                  {opt}
                </button>
              );
            })}
            {answers[i] !== null && <span className="text-muted">{answers[i] === t.word ? "Yes, that is a word." : "No, that one straddles a word boundary."}</span>}
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Slider label="Words heard so far" value={n} min={6} max={300} step={6} onChange={setN} />
      </div>
      <button type="button" onClick={() => setShow((v) => !v)} className="mt-2 text-sm text-accent underline underline-offset-2">
        {show ? "Hide the word boundaries" : "Show the word boundaries"}
      </button>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full"
        role="img"
        aria-label={`Transitional probability between neighbouring syllables, computed from ${n} words of stream. Average inside words ${mean(within).toFixed(2)}, average across word boundaries ${mean(across).toFixed(2)}.`}
      >
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={PAD.l - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {g.toFixed(1)}
            </text>
          </g>
        ))}
        {vals.map((v, i) => {
          const x1 = PAD.l + i * step;
          const x2 = x1 + step;
          const nxt = vals[i + 1];
          return (
            <g key={i}>
              {nxt !== undefined && <line x1={x1 + step / 2} y1={y(v)} x2={x2 + step / 2} y2={y(nxt)} stroke={C.a} strokeWidth="2" />}
              <circle cx={x1 + step / 2} cy={y(v)} r="4" fill={show && shown[i].end ? C.bad : C.a} />
            </g>
          );
        })}
        {shown.map((s, i) => (
          <text key={i} x={PAD.l + i * step} y={H - 18} textAnchor="middle" fontSize="11" fill={show && s.end ? C.bad : "currentColor"} fontFamily="monospace">
            {s.s}
          </text>
        ))}
        <text x={PAD.l} y={H - 2} fontSize="11" fill={C.soft}>
          Each dot: how often the left syllable was followed by the right one, out of all the times the left syllable occurred.
        </text>
      </svg>
      <p className="mt-2 text-sm">
        Average chance that the next syllable follows: inside a word <strong className="tabular-nums">{mean(within).toFixed(2)}</strong>, across a boundary{" "}
        <strong className="tabular-nums">{mean(across).toFixed(2)}</strong>. Drag the slider: with more listening, the dips at the boundaries settle into a steady pattern.
      </p>
    </Frame>
  );
}
