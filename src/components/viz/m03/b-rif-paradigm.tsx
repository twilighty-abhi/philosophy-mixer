"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

const W = 640;
const H = 250;

type Kind = "rp+" | "rp-" | "nrp";
const ITEMS: { cat: string; word: string; kind: Kind }[] = [
  { cat: "Fruit", word: "orange", kind: "rp+" },
  { cat: "Fruit", word: "lemon", kind: "rp+" },
  { cat: "Fruit", word: "banana", kind: "rp-" },
  { cat: "Fruit", word: "cherry", kind: "rp-" },
  { cat: "Drink", word: "coffee", kind: "nrp" },
  { cat: "Drink", word: "milk", kind: "nrp" },
  { cat: "Drink", word: "tea", kind: "nrp" },
  { cat: "Drink", word: "juice", kind: "nrp" },
];

const PHASES = ["1. Study all pairs", "2. Practise some", "3. Final test"] as const;

const KIND_INFO: Record<Kind, { name: string; colour: string; level: number; verdict: string }> = {
  "rp+": { name: "Practised", colour: C.good, level: 0.85, verdict: "recalled best" },
  nrp: { name: "Unpractised, other category (baseline)", colour: C.soft, level: 0.55, verdict: "baseline" },
  "rp-": { name: "Unpractised, same category", colour: C.bad, level: 0.4, verdict: "below baseline" },
};

export function RifParadigm() {
  const [phase, setPhase] = useState(0);

  const colX = { Fruit: 40, Drink: 200 };
  const rowY = (k: number) => 52 + k * 42;

  return (
    <Frame
      title="How retrieval-induced forgetting is tested"
      caption="A diagram of the procedure, not real data. The bar heights show only the ordering found in the research (practised best, related unpractised items below the unrelated baseline), not the size of the effect."
    >
      <div className="flex flex-wrap gap-2">
        {PHASES.map((p, k) => (
          <Pill key={p} active={phase === k} onClick={() => setPhase(k)}>
            {p}
          </Pill>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          phase === 0
            ? "Phase 1: eight category and word pairs are studied, four fruits and four drinks."
            : phase === 1
              ? "Phase 2: only orange and lemon are practised with stem cues such as fruit-or. Banana, cherry and all drinks are not practised."
              : "Phase 3: practised fruits are recalled best; drinks set the baseline; unpractised fruits fall below the baseline."
        }
      >
        {(["Fruit", "Drink"] as const).map((cat) => (
          <text key={cat} x={colX[cat]} y={28} fontSize="13" fontWeight="600" fill="currentColor">
            {cat}
          </text>
        ))}
        {(["Fruit", "Drink"] as const).map((cat) =>
          ITEMS.filter((it) => it.cat === cat).map((it, k) => {
            const practising = phase === 1 && it.kind === "rp+";
            const colour = phase === 2 ? KIND_INFO[it.kind].colour : practising ? C.good : C.grid;
            const text = practising ? `${cat.toLowerCase()} - ${it.word.slice(0, 2)}___ ?` : `${cat.toLowerCase()} - ${it.word}`;
            return (
              <g key={it.word}>
                <rect x={colX[cat] - 8} y={rowY(k) - 18} width={140} height={30} rx="6" fill="none" stroke={colour} strokeWidth={practising || phase === 2 ? 2.5 : 1.5} />
                <text x={colX[cat]} y={rowY(k) + 2} fontSize="13" fill={phase === 1 && !practising ? C.soft : "currentColor"}>
                  {text}
                </text>
              </g>
            );
          }),
        )}
        {phase < 2 ? (
          <text x={390} y={60} fontSize="12" fill={C.soft}>
            <tspan x={390} dy="0">
              {phase === 0 ? "Everyone studies all eight pairs." : "Only orange and lemon are"}
            </tspan>
            <tspan x={390} dy="18">
              {phase === 0 ? "Next, some are practised." : "practised, from cues like fruit-or___."}
            </tspan>
            <tspan x={390} dy="18">
              {phase === 0 ? "" : "Banana, cherry and the drinks are"}
            </tspan>
            <tspan x={390} dy="18">
              {phase === 0 ? "" : "left alone."}
            </tspan>
          </text>
        ) : (
          (["rp+", "nrp", "rp-"] as Kind[]).map((k, idx) => {
            const info = KIND_INFO[k];
            const x = 380 + idx * 85;
            const top = 30;
            const bottom = 200;
            const h = info.level * (bottom - top);
            return (
              <g key={k}>
                <rect x={x} y={bottom - h} width={60} height={h} rx="4" fill={info.colour} />
                <text x={x + 30} y={bottom + 16} textAnchor="middle" fontSize="11" fill="currentColor">
                  {k === "rp+" ? "Practised" : k === "nrp" ? "Drinks" : "Banana,"}
                </text>
                <text x={x + 30} y={bottom + 30} textAnchor="middle" fontSize="11" fill="currentColor">
                  {k === "rp+" ? "fruits" : k === "nrp" ? "(baseline)" : "cherry"}
                </text>
                <text x={x + 30} y={bottom - h - 6} textAnchor="middle" fontSize="10" fill={C.soft}>
                  {info.verdict}
                </text>
              </g>
            );
          })
        )}
        {phase === 2 && (
          <line x1={372} x2={630} y1={200 - KIND_INFO.nrp.level * 170} y2={200 - KIND_INFO.nrp.level * 170} stroke={C.soft} strokeDasharray="4 4" />
        )}
      </svg>
      <p className="mt-2 text-sm">
        {phase === 0 && "Step through the three phases."}
        {phase === 1 && "Practice strengthens orange and lemon. The question is what happens to banana and cherry, which share the fruit cue."}
        {phase === 2 &&
          "The surprise is the red bar. Banana and cherry were never practised, yet they end up harder to recall than the drinks, which were never practised either. Practising some fruits seems to cost the other fruits."}
      </p>
    </Frame>
  );
}
