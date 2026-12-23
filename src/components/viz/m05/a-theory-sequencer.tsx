"use client";

import { useEffect, useState } from "react";
import { C, Frame, Pill } from "../shared";

type TokenId = "see" | "thalamus" | "body" | "feel" | "label";

const TOKENS: Record<TokenId, { long: string; short: string }> = {
  see: { long: "You see the bear", short: "See the bear" },
  thalamus: { long: "The brain (the thalamus, as Cannon saw it) handles the signal", short: "Brain relays" },
  body: { long: "Your body reacts: heart pounding, legs running", short: "Body reacts" },
  feel: { long: "You feel afraid", short: "Feel afraid" },
  label: { long: "You read the situation and label the arousal: \"this is fear\"", short: "Label it" },
};

type Theory = {
  name: string;
  start: TokenId[];
  // Each step is a list of tokens; two tokens in one step happen at the same time.
  steps: TokenId[][];
  slogan: string;
};

const THEORIES: Record<string, Theory> = {
  jl: {
    name: "James-Lange",
    start: ["feel", "see", "body"],
    steps: [["see"], ["body"], ["feel"]],
    slogan: "Body first. The feeling is your sense of the body's changes: you feel afraid because you run.",
  },
  cb: {
    name: "Cannon-Bard",
    start: ["body", "feel", "see", "thalamus"],
    steps: [["see"], ["thalamus"], ["body", "feel"]],
    slogan: "Brain first. One signal triggers the feeling and the bodily response at the same time, in parallel. Either order of the last two counts, because neither causes the other.",
  },
  ss: {
    name: "Schachter-Singer",
    start: ["label", "feel", "body", "see"],
    steps: [["see"], ["body"], ["label"], ["feel"]],
    slogan: "Arousal plus a label. A general, all-purpose arousal comes first; you then use the situation to decide what it means, and that decides which emotion you feel.",
  },
};

function isCorrect(order: TokenId[], steps: TokenId[][]) {
  let i = 0;
  for (const step of steps) {
    const slice = order.slice(i, i + step.length);
    if (slice.length !== step.length || !step.every((t) => slice.includes(t))) return false;
    i += step.length;
  }
  return i === order.length;
}

const W = 640;
const H = 170;

export function EmotionTheorySequencer() {
  const [key, setKey] = useState<string>("jl");
  const theory = THEORIES[key];
  const [orders, setOrders] = useState<Record<string, TokenId[]>>(() =>
    Object.fromEntries(Object.entries(THEORIES).map(([k, t]) => [k, t.start])),
  );
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [playing, setPlaying] = useState(false);
  const [lit, setLit] = useState(-1);
  const order = orders[key];
  const revealed = !!checked[key];
  const right = isCorrect(order, theory.steps);

  const active = playing && lit < theory.steps.length - 1;

  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => setLit((l) => l + 1), 900);
    return () => window.clearTimeout(id);
  }, [active, lit]);

  function choose(k: string) {
    setKey(k);
    setPlaying(false);
    setLit(-1);
  }

  function move(i: number, d: number) {
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrders((o) => ({ ...o, [key]: next }));
    setChecked((c) => ({ ...c, [key]: false }));
    setPlaying(false);
    setLit(-1);
  }

  // What the diagram shows: the theory's real structure once checked, otherwise the learner's order.
  const lanes: TokenId[][] = revealed ? theory.steps : order.map((t) => [t]);
  const n = lanes.length;
  const gap = 34;
  const bw = (W - 20 - gap * (n - 1)) / n;
  const bh = 46;
  const bx = (i: number) => 10 + i * (bw + gap);
  const by = (k: number, m: number) => (m === 1 ? H / 2 - bh / 2 : k === 0 ? H / 2 - bh - 8 : H / 2 + 8);

  const label = revealed
    ? `${theory.name} sequence: ${theory.steps.map((s) => s.map((t) => TOKENS[t].short).join(" and at the same time ")).join(", then ")}.`
    : `Your current order for ${theory.name}: ${order.map((t) => TOKENS[t].short).join(", then ")}.`;

  return (
    <Frame
      title="Try it: put the bear scene in each theory's order"
      caption="A teaching diagram of the three classic theories, not data. Pick a theory, arrange the events with the arrow buttons, then check. Once checked, press play to watch the scene unfold the way that theory says it does."
    >
      <div className="flex flex-wrap gap-2">
        {Object.entries(THEORIES).map(([k, t]) => (
          <Pill key={k} active={key === k} onClick={() => choose(k)}>
            {t.name}
          </Pill>
        ))}
      </div>

      <ol className="mt-4 space-y-2">
        {order.map((t, i) => (
          <li key={t} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
            <span className="w-5 font-mono text-muted tabular-nums">{i + 1}</span>
            <span className="flex-1">{TOKENS[t].long}</span>
            <button
              type="button"
              className="rounded border border-line px-2 disabled:opacity-30"
              onClick={() => move(i, -1)}
              disabled={i === 0}
              aria-label={`Move "${TOKENS[t].short}" earlier`}
            >
              ↑
            </button>
            <button
              type="button"
              className="rounded border border-line px-2 disabled:opacity-30"
              onClick={() => move(i, 1)}
              disabled={i === order.length - 1}
              aria-label={`Move "${TOKENS[t].short}" later`}
            >
              ↓
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          className="rounded-full border border-foreground px-3 py-1"
          onClick={() => {
            setChecked((c) => ({ ...c, [key]: true }));
            setLit(-1);
          }}
        >
          Check my order
        </button>
        {revealed && (
          <button
            type="button"
            className="rounded-full border border-line px-3 py-1"
            onClick={() => {
              setLit(0);
              setPlaying(true);
            }}
          >
            {active ? "Playing..." : "Play the scene"}
          </button>
        )}
        {revealed && (
          <span style={{ color: right ? C.good : C.bad }} aria-live="polite">
            {right ? "Right order." : "Not quite. The diagram now shows this theory's order."}
          </span>
        )}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={label}>
        <text x={10} y={16} fontSize="12" fill={C.soft}>
          {revealed ? `${theory.name}, as the theory has it` : "Your order so far"}
        </text>
        {lanes.map((step, i) => (
          <g key={i}>
            {i > 0 && (
              <g>
                <line x1={bx(i) - gap + 4} x2={bx(i) - 8} y1={H / 2} y2={H / 2} stroke={C.soft} strokeWidth="2" />
                <polygon points={`${bx(i) - 4},${H / 2} ${bx(i) - 11},${H / 2 - 5} ${bx(i) - 11},${H / 2 + 5}`} fill={C.soft} />
              </g>
            )}
            {step.map((t, k) => {
              const on = revealed && lit >= i;
              return (
                <g key={t}>
                  <rect
                    x={bx(i)}
                    y={by(k, step.length)}
                    width={bw}
                    height={bh}
                    rx="8"
                    fill={on ? C.a : "transparent"}
                    fillOpacity={on ? 0.85 : 1}
                    stroke={on ? C.a : C.soft}
                    strokeWidth="1.5"
                    style={{ transition: "fill 300ms" }}
                  />
                  <text
                    x={bx(i) + bw / 2}
                    y={by(k, step.length) + bh / 2 + 4}
                    textAnchor="middle"
                    fontSize="13"
                    fill={on ? "#fff" : "currentColor"}
                  >
                    {TOKENS[t].short}
                  </text>
                </g>
              );
            })}
            {step.length > 1 && (
              <text x={bx(i) + bw / 2} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
                at the same time
              </text>
            )}
          </g>
        ))}
      </svg>
      {revealed && <p className="mt-2 text-sm">{theory.slogan}</p>}
    </Frame>
  );
}
