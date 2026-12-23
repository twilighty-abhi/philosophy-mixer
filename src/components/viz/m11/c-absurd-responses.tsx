"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type R = "none" | "physical" | "philosophical" | "revolt";

const RESPONSES: Record<Exclude<R, "none">, { label: string; keepsHuman: boolean; keepsWorld: boolean; text: string; verdict: string }> = {
  physical: {
    label: "Physical suicide",
    keepsHuman: false,
    keepsWorld: true,
    text: "Ends the clash by ending the person who feels it.",
    verdict: "Camus rejects it: it surrenders to the absurd instead of facing it.",
  },
  philosophical: {
    label: "A leap to comforting meaning",
    keepsHuman: true,
    keepsWorld: false,
    text: "Ends the clash by deciding the world does supply a meaning after all, through a faith or a system, without honest grounds. Often called \"philosophical suicide\".",
    verdict: "Camus criticises it, naming Kierkegaard among others: it dissolves the tension by giving up on honesty.",
  },
  revolt: {
    label: "Revolt",
    keepsHuman: true,
    keepsWorld: true,
    text: "Keeps both sides in view. You go on living, fully aware, refusing both false hope and despair.",
    verdict: "Camus's answer. The tension stays, and living lucidly inside it is the point.",
  },
};

const W = 620;
const H = 200;

export function AbsurdResponses() {
  const [r, setR] = useState<R>("none");
  const cur = r === "none" ? null : RESPONSES[r];
  const human = cur ? cur.keepsHuman : true;
  const world = cur ? cur.keepsWorld : true;
  const absurd = human && world;

  return (
    <Frame
      title="The absurd and three ways out"
      caption="A diagram of Camus's argument in The Myth of Sisyphus. The absurd is not in us alone or in the world alone; it exists only while both sides are present, so a response that removes either side makes it disappear."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={
          cur
            ? `${cur.label}: ${cur.keepsHuman ? "the human demand remains" : "the human demand is gone"}, ${cur.keepsWorld ? "the silent world remains" : "the silent world is replaced by a comforting meaning"}. The absurd ${absurd ? "remains" : "disappears"}.`
            : "The human demand for meaning on the left, the silent world on the right, and the absurd as the tension between them."
        }
      >
        <g opacity={human ? 1 : 0.2}>
          <rect x={10} y={50} width={180} height={100} rx={12} fill="none" stroke={C.a} strokeWidth={2.5} />
          <text x={100} y={88} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
            Us
          </text>
          <text x={100} y={110} textAnchor="middle" fontSize="11.5" fill="currentColor">
            hunger for meaning,
          </text>
          <text x={100} y={126} textAnchor="middle" fontSize="11.5" fill="currentColor">
            order and clarity
          </text>
        </g>
        <g opacity={world ? 1 : 0.2}>
          <rect x={W - 190} y={50} width={180} height={100} rx={12} fill="none" stroke={C.b} strokeWidth={2.5} />
          <text x={W - 100} y={88} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
            The world
          </text>
          <text x={W - 100} y={110} textAnchor="middle" fontSize="11.5" fill="currentColor">
            silent: it supplies
          </text>
          <text x={W - 100} y={126} textAnchor="middle" fontSize="11.5" fill="currentColor">
            none of these
          </text>
        </g>
        {!world && (
          <text x={W - 100} y={172} textAnchor="middle" fontSize="11" fill={C.soft}>
            replaced by a comforting answer
          </text>
        )}
        {absurd ? (
          <g>
            <path d={`M190,100 ${Array.from({ length: 12 }, (_, i) => `L${200 + i * 20},${i % 2 ? 88 : 112}`).join(" ")} L${W - 190},100`} fill="none" stroke={r === "revolt" ? C.good : C.bad} strokeWidth={3} />
            <text x={W / 2} y={40} textAnchor="middle" fontSize="13" fontWeight="700" fill={r === "revolt" ? C.good : C.bad}>
              {r === "revolt" ? "the absurd, held in full view" : "the absurd"}
            </text>
          </g>
        ) : (
          <g>
            <line x1={190} x2={W - 190} y1={100} y2={100} stroke={C.grid} strokeWidth={2} strokeDasharray="5 5" />
            <text x={W / 2} y={40} textAnchor="middle" fontSize="13" fill={C.soft}>
              no tension left: the absurd is gone
            </text>
          </g>
        )}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={r === "none"} onClick={() => setR("none")}>
          The clash
        </Pill>
        {(Object.keys(RESPONSES) as Exclude<R, "none">[]).map((k) => (
          <Pill key={k} active={r === k} onClick={() => setR(k)}>
            {RESPONSES[k].label}
          </Pill>
        ))}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        {cur ? (
          <>
            {cur.text} <strong>{cur.verdict}</strong>
          </>
        ) : (
          "We demand meaning, order and clarity; the world gives no answer. Camus calls the clash between the two the absurd. Choose a response to see what it does to the clash."
        )}
      </p>
    </Frame>
  );
}
