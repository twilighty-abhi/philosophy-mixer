"use client";

import { useEffect, useState } from "react";
import { C, Frame } from "../shared";

const LEN = 12;
const MAX_LISTS = 5;
const POOL = [
  "apple", "bridge", "candle", "doctor", "engine", "forest", "garden", "hammer", "island", "jacket", "kettle", "ladder",
  "magnet", "needle", "orange", "pencil", "rabbit", "saddle", "teapot", "violin", "wallet", "anchor", "basket", "carpet",
  "dragon", "feather", "guitar", "helmet", "jungle", "lemon", "mirror", "napkin", "pillow", "rocket", "spider", "tunnel",
  "button", "camera", "dolphin", "falcon", "goblet", "harbour", "lantern", "marble", "pepper", "river", "silver", "tiger",
  "window", "zebra", "castle", "monkey", "bottle", "cotton", "planet", "ribbon", "statue", "turtle", "valley", "wizard",
];

type Phase = "idle" | "show" | "gap" | "recall";

export function SerialPositionCurve() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [order, setOrder] = useState<string[]>([]);
  const [list, setList] = useState(0);
  const [pos, setPos] = useState(0);
  const [input, setInput] = useState("");
  const [hits, setHits] = useState<boolean[][]>([]);

  const words = order.slice(list * LEN, list * LEN + LEN);

  useEffect(() => {
    if (phase === "show") {
      const id = window.setTimeout(() => setPhase("gap"), 1000);
      return () => window.clearTimeout(id);
    }
    if (phase === "gap") {
      const id = window.setTimeout(() => {
        if (pos + 1 >= LEN) setPhase("recall");
        else {
          setPos(pos + 1);
          setPhase("show");
        }
      }, 150);
      return () => window.clearTimeout(id);
    }
  }, [phase, pos]);

  function startList(n: number, ord: string[]) {
    setOrder(ord);
    setList(n);
    setPos(0);
    setInput("");
    setPhase("show");
  }

  function begin() {
    const ord = [...POOL];
    for (let i = ord.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ord[i], ord[j]] = [ord[j], ord[i]];
    }
    setHits([]);
    startList(0, ord);
  }

  function submit() {
    const said = new Set(input.toLowerCase().split(/[^a-z]+/).filter(Boolean));
    setHits((h) => [...h, words.map((w) => said.has(w))]);
    setPhase("idle");
  }

  const W = 640;
  const H = 240;
  const P = { l: 46, r: 14, t: 14, b: 40 };
  const x = (i: number) => P.l + (i / (LEN - 1)) * (W - P.l - P.r);
  const y = (v: number) => P.t + (1 - v) * (H - P.t - P.b);
  const rate = Array.from({ length: LEN }, (_, i) => (hits.length ? hits.filter((h) => h[i]).length / hits.length : 0));
  const done = hits.length;
  const firstThree = done ? Math.round((100 * (rate[0] + rate[1] + rate[2])) / 3) : 0;
  const middle = done ? Math.round((100 * rate.slice(4, 8).reduce((a, b) => a + b, 0)) / 4) : 0;
  const lastThree = done ? Math.round((100 * (rate[9] + rate[10] + rate[11])) / 3) : 0;

  return (
    <Frame
      title="Try it: draw your own serial position curve"
      caption="Your own data, not study data. With only a few lists the curve will be bumpy; the classic shape is high at the start (primacy), low in the middle, and high at the end (recency)."
    >
      <div className="flex h-28 items-center justify-center rounded-lg border border-line" aria-live="polite">
        {phase === "show" ? (
          <span className="text-4xl font-semibold">{words[pos]}</span>
        ) : phase === "gap" ? (
          <span className="text-4xl text-muted"> </span>
        ) : phase === "recall" ? (
          <form
            className="flex w-full flex-wrap items-center justify-center gap-2 px-3"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label htmlFor="serial-recall" className="w-full text-center text-sm text-muted">
              Type every word you remember, in any order, separated by spaces
            </label>
            <input
              id="serial-recall"
              autoFocus
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-w-0 flex-1 rounded border border-line bg-transparent px-2 py-1"
            />
            <button type="submit" className="rounded-full border border-line px-3 py-1 text-sm">
              Done
            </button>
          </form>
        ) : done === 0 ? (
          <button type="button" className="rounded-full border border-line px-4 py-1 text-sm hover:border-foreground/40" onClick={begin}>
            Start list 1 (12 words, one per second)
          </button>
        ) : done < MAX_LISTS ? (
          <div className="flex gap-3 text-sm">
            <button type="button" className="rounded-full border border-line px-4 py-1 hover:border-foreground/40" onClick={() => startList(done, order)}>
              Start list {done + 1} of {MAX_LISTS}
            </button>
            <button type="button" className="text-accent underline underline-offset-2" onClick={begin}>
              Start over
            </button>
          </div>
        ) : (
          <button type="button" className="rounded-full border border-line px-4 py-1 text-sm" onClick={begin}>
            All {MAX_LISTS} lists done. Start over
          </button>
        )}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={done ? `Your recall by position over ${done} lists: first three positions ${firstThree}%, middle ${middle}%, last three ${lastThree}%.` : "Empty chart: no lists done yet."}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={P.l} x2={W - P.r} y1={y(g)} y2={y(g)} stroke={C.grid} />
            <text x={P.l - 8} y={y(g) + 4} textAnchor="end" fontSize="11" fill={C.soft}>{Math.round(g * 100)}%</text>
          </g>
        ))}
        {Array.from({ length: LEN }, (_, i) => (
          <text key={i} x={x(i)} y={H - 20} textAnchor="middle" fontSize="11" fill={C.soft}>{i + 1}</text>
        ))}
        <text x={(P.l + W - P.r) / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>position in the list</text>
        {done > 0 && (
          <>
            <polyline fill="none" stroke={C.a} strokeWidth={2.5} points={rate.map((v, i) => `${x(i)},${y(v)}`).join(" ")} />
            {rate.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={4} fill={C.a} />
            ))}
          </>
        )}
        {done === 0 && (
          <text x={W / 2} y={H / 2} textAnchor="middle" fontSize="13" fill={C.soft}>Your curve appears here after the first list</text>
        )}
      </svg>
      {done > 0 && (
        <p className="mt-1 text-sm">
          Over {done} {done === 1 ? "list" : "lists"}: first three words <strong>{firstThree}%</strong>, middle words <strong>{middle}%</strong>, last three words <strong>{lastThree}%</strong>.
        </p>
      )}
    </Frame>
  );
}
