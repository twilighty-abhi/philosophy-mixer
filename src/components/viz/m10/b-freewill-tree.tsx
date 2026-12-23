"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A decision tree through the main positions on free will, as set out in the w4-l1 brief.
// The learner answers up to three questions and lands on a position. Each ending gives the
// position's strongest case first, then its main objection. No position is marked as correct.

type NodeId = "q1" | "q2" | "q3" | "compat" | "lib" | "hd" | "hi";

type Question = { kind: "q"; text: string; options: { label: string; to: NodeId }[] };
type Ending = {
  kind: "end";
  name: string;
  claim: string;
  strongest: string;
  objection: string;
  free: string;
  responsible: string;
};

const NODES: Record<NodeId, Question | Ending> = {
  q1: {
    kind: "q",
    text: "Suppose the past and the laws of nature fixed every choice you will ever make. Could you still act freely?",
    options: [
      { label: "Yes, I could still act freely", to: "compat" },
      { label: "No, that would rule freedom out", to: "q2" },
    ],
  },
  q2: {
    kind: "q",
    text: "So freedom needs determinism to be false. Do people, at least sometimes, act freely?",
    options: [
      { label: "Yes, some of our choices are free", to: "lib" },
      { label: "No, we do not have free will", to: "q3" },
    ],
  },
  q3: {
    kind: "q",
    text: "What is the main reason we lack free will?",
    options: [
      { label: "Because determinism is true", to: "hd" },
      { label: "Because, determined or random, our choices come from things we did not choose", to: "hi" },
    ],
  },
  compat: {
    kind: "end",
    name: "Compatibilism",
    claim: "Free will and determinism can both be true.",
    strongest:
      "You act freely when you do what you want, for reasons you endorse, without coercion or compulsion. Your wants having causes does not change that. On this view, this is the very kind of freedom we care about when we praise and blame.",
    objection:
      "The consequence argument: if your acts follow from the past and the laws, and you control neither, it is hard to see how you control your acts.",
    free: "Yes, when you act on your own reasons without coercion.",
    responsible: "Yes, in the same cases.",
  },
  lib: {
    kind: "end",
    name: "Libertarianism (about free will, not politics)",
    claim: "We have free will, and so determinism is false for at least some human choices.",
    strongest:
      "It takes at face value the sense that, when you choose, more than one future is open. Accounts include agent causation, and Robert Kane's self-forming actions, in which indeterminism during deliberation makes you the ultimate source of some choices.",
    objection:
      "The libertarian puzzle: if a choice is undetermined, it looks random, and a random event is not under your control either. Critics find the proposed fixes mysterious.",
    free: "Yes, but only if some choices are undetermined.",
    responsible: "Yes, ultimately so for some choices.",
  },
  hd: {
    kind: "end",
    name: "Hard determinism",
    claim: "Determinism is true, and so there is no free will.",
    strongest:
      "It accepts the consequence argument and does not try to rescue freedom with a weaker definition. If every act follows from the past and the laws, nothing you do was ever up to you in the deep sense.",
    objection:
      "Whether our universe is deterministic is an open question in physics: quantum theory is often read as indeterministic, though interpretations differ. Compatibilists also say it has picked the wrong notion of freedom.",
    free: "No.",
    responsible: "Not in the deep sense.",
  },
  hi: {
    kind: "end",
    name: "No free will either way (sometimes called hard incompatibilism)",
    claim: "Determined or random, our choices come from factors we did not choose, so we are not ultimately responsible.",
    strongest:
      "It does not depend on how physics turns out. This is the luck problem, pressed by Derk Pereboom and Galen Strawson. Some on this side argue we should drop retributive blame while keeping other practices.",
    objection:
      "Compatibilists reply that ultimate self-creation was never needed: acting on reasons you endorse is enough for the responsibility we care about.",
    free: "No.",
    responsible: "Not ultimately. Some practices of holding to account can stay.",
  },
};

// Layout of the tree diagram.
const POS: Record<NodeId, { x: number; y: number; label: string }> = {
  q1: { x: 260, y: 30, label: "Free if determined?" },
  compat: { x: 110, y: 100, label: "Compatibilism" },
  q2: { x: 410, y: 100, label: "Do we have it?" },
  lib: { x: 290, y: 170, label: "Libertarianism" },
  q3: { x: 530, y: 170, label: "Why not?" },
  hd: { x: 440, y: 240, label: "Hard determinism" },
  hi: { x: 610, y: 240, label: "No free will either way" },
};
const EDGES: [NodeId, NodeId, string][] = [
  ["q1", "compat", "yes"],
  ["q1", "q2", "no"],
  ["q2", "lib", "yes"],
  ["q2", "q3", "no"],
  ["q3", "hd", "determinism"],
  ["q3", "hi", "either way"],
];
const W = 720;
const H = 270;

export function FreeWillTree() {
  const [path, setPath] = useState<NodeId[]>(["q1"]);
  const current = path[path.length - 1];
  const node = NODES[current];
  const onPath = (a: NodeId, b: NodeId) => path.some((p, i) => p === a && path[i + 1] === b);

  const label =
    node.kind === "end"
      ? `Decision tree of free-will positions. Your answers lead to ${node.name}.`
      : `Decision tree of free-will positions. ${path.length - 1} questions answered so far.`;

  return (
    <Frame
      title="Walk the tree: where do you stand on free will?"
      caption="A map of positions, not a test with a right answer. Each ending gives the position at its strongest, then its main objection. Go back and try the other branches."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
        {EDGES.map(([a, b, t]) => {
          const active = onPath(a, b);
          const pa = POS[a];
          const pb = POS[b];
          return (
            <g key={`${a}-${b}`}>
              <line
                x1={pa.x}
                y1={pa.y + 14}
                x2={pb.x}
                y2={pb.y - 14}
                stroke={active ? C.a : C.grid}
                strokeWidth={active ? 3 : 1.5}
              />
              <text x={(pa.x + pb.x) / 2 + (pb.x < pa.x ? -8 : 8)} y={(pa.y + pb.y) / 2 + 4} textAnchor={pb.x < pa.x ? "end" : "start"} fontSize="11" fill={C.soft}>
                {t}
              </text>
            </g>
          );
        })}
        {(Object.keys(POS) as NodeId[]).map((id) => {
          const p = POS[id];
          const isEnd = NODES[id].kind === "end";
          const visited = path.includes(id);
          const here = id === current;
          const w = isEnd ? 160 : 140;
          return (
            <g key={id}>
              <rect
                x={p.x - w / 2}
                y={p.y - 14}
                width={w}
                height={28}
                rx={isEnd ? 4 : 14}
                fill={here ? C.a : "none"}
                fillOpacity={here ? 0.15 : 1}
                stroke={visited ? C.a : C.soft}
                strokeWidth={here ? 2.5 : 1}
              />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight={here ? 700 : 400}>
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 rounded-lg border border-line p-4 text-sm" aria-live="polite">
        {node.kind === "q" ? (
          <>
            <p className="font-medium">{node.text}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {node.options.map((o) => (
                <button
                  key={o.to}
                  type="button"
                  onClick={() => setPath((p) => [...p, o.to])}
                  className="rounded-lg border border-line px-3 py-2 text-left hover:border-foreground/40"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-base font-semibold">{node.name}</p>
            <p className="mt-1">{node.claim}</p>
            <p className="mt-3">
              <strong>At its strongest.</strong> {node.strongest}
            </p>
            <p className="mt-2">
              <strong>Main objection.</strong> {node.objection}
            </p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              <dt className="text-muted">Do we act freely?</dt>
              <dd>{node.free}</dd>
              <dt className="text-muted">Are we morally responsible?</dt>
              <dd>{node.responsible}</dd>
            </dl>
          </>
        )}
      </div>

      <div className="mt-2 flex gap-4 text-sm">
        <button
          type="button"
          className="text-accent underline underline-offset-2 disabled:opacity-40"
          disabled={path.length < 2}
          onClick={() => setPath((p) => p.slice(0, -1))}
        >
          Back one step
        </button>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setPath(["q1"])}>
          Start again
        </button>
      </div>
    </Frame>
  );
}
