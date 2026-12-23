"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Fact = { id: string; cand: "A" | "B"; good: boolean; text: string; holders: number[] };

// A constructed puzzle with the structure of a hidden profile (as in Stasser and Titus 1985),
// not materials from the study. Facts every member holds favour A; facts spread one or two per
// member favour B. Each member alone prefers A, but with everything pooled B is better.
const FACTS: Fact[] = [
  { id: "a1", cand: "A", good: true, text: "Confident public speaker", holders: [0, 1, 2] },
  { id: "a2", cand: "A", good: true, text: "Long service to the party", holders: [0, 1, 2] },
  { id: "a3", cand: "A", good: true, text: "Well connected locally", holders: [0, 1, 2] },
  { id: "a4", cand: "A", good: true, text: "Good at raising money", holders: [0, 1, 2] },
  { id: "b-1", cand: "B", good: false, text: "Less polished in interviews", holders: [0, 1, 2] },
  { id: "a-1", cand: "A", good: false, text: "Poor record managing budgets", holders: [0] },
  { id: "a-2", cand: "A", good: false, text: "Often misses meetings", holders: [1] },
  { id: "b1", cand: "B", good: true, text: "Clear, costed housing plan", holders: [0] },
  { id: "b2", cand: "B", good: true, text: "Cut waste in last role", holders: [0] },
  { id: "b3", cand: "B", good: true, text: "Respected by both sides", holders: [1] },
  { id: "b4", cand: "B", good: true, text: "Strong on transport", holders: [1] },
  { id: "b5", cand: "B", good: true, text: "Kept past promises", holders: [2] },
  { id: "b6", cand: "B", good: true, text: "Very hard-working", holders: [2] },
];
const MEMBERS = ["Ana", "Ben", "Chen"];

const score = (facts: Fact[], c: "A" | "B") => facts.filter((f) => f.cand === c).reduce((s, f) => s + (f.good ? 1 : -1), 0);

export function HiddenProfilePuzzle() {
  const [raised, setRaised] = useState<Set<string>>(new Set());
  const raisedFacts = FACTS.filter((f) => raised.has(f.id));
  const gA = score(raisedFacts, "A");
  const gB = score(raisedFacts, "B");
  const lead = raisedFacts.length === 0 ? "nobody yet" : gA === gB ? "a tie" : gA > gB ? "Candidate A" : "Candidate B";
  const allA = score(FACTS, "A");
  const allB = score(FACTS, "B");

  const toggle = (id: string) =>
    setRaised((r) => {
      const n = new Set(r);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const W = 640;
  const H = 120;
  const mid = W / 2;
  const unit = 26;
  const bar = (v: number, yy: number, colour: string, label: string) => (
    <g>
      <text x={60} y={yy + 15} textAnchor="end" fontSize="12" fill="currentColor">
        {label}
      </text>
      <rect x={v >= 0 ? mid : mid + v * unit} y={yy} width={Math.max(2, Math.abs(v) * unit)} height={22} rx="3" fill={colour} />
      <text x={v >= 0 ? mid + v * unit + 6 : mid + v * unit - 6} y={yy + 15} textAnchor={v >= 0 ? "start" : "end"} fontSize="12" fill="currentColor">
        {v > 0 ? `+${v}` : v}
      </text>
    </g>
  );

  return (
    <Frame
      title="Try it: a hidden profile"
      caption="A constructed example with the structure Stasser and Titus studied, not their materials. Each fact counts +1 if good and -1 if bad. Facts everyone knows favour A. Facts that only one person knows favour B. Alone, each member prefers A; with everything pooled, B comes out ahead."
    >
      <p className="text-sm">
        Three committee members must pick a candidate. Before the meeting, each read a different set of facts. Each member alone prefers{" "}
        <strong>Candidate A</strong>. Click facts to raise them in the discussion.
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Pill active={false} onClick={() => setRaised(new Set(FACTS.filter((f) => f.holders.length === 3).map((f) => f.id)))}>
          Typical meeting: only shared facts
        </Pill>
        <Pill active={false} onClick={() => setRaised(new Set(FACTS.map((f) => f.id)))}>
          Pool everything
        </Pill>
        <Pill active={false} onClick={() => setRaised(new Set())}>
          Clear
        </Pill>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {MEMBERS.map((m, mi) => {
          const own = FACTS.filter((f) => f.holders.includes(mi));
          const a = score(own, "A");
          const b = score(own, "B");
          return (
            <div key={m} className="rounded-lg border border-line p-3 text-sm">
              <p className="font-semibold">
                {m} <span className="font-normal text-muted">alone prefers {a > b ? "A" : "B"} ({a > 0 ? `+${a}` : a} vs {b > 0 ? `+${b}` : b})</span>
              </p>
              <ul className="mt-2 space-y-1">
                {own.map((f) => (
                  <li key={f.id}>
                    <button
                      type="button"
                      aria-pressed={raised.has(f.id)}
                      onClick={() => toggle(f.id)}
                      className={`w-full rounded-md border px-2 py-1 text-left ${raised.has(f.id) ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                    >
                      <span style={{ color: raised.has(f.id) ? undefined : f.good ? C.good : C.bad }}>{f.good ? "+" : "-"}</span> {f.cand}: {f.text}
                      {f.holders.length === 3 && <span className="text-xs opacity-70"> (shared)</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Facts raised: ${raisedFacts.length} of ${FACTS.length}. Group tally: A ${gA}, B ${gB}. Leading: ${lead}. With all facts pooled, A would be ${allA} and B ${allB}.`}
      >
        <line x1={mid} x2={mid} y1={6} y2={H - 20} stroke={C.soft} />
        {bar(gA, 14, C.a, "A")}
        {bar(gB, 52, C.b, "B")}
        <text x={mid} y={H - 4} textAnchor="middle" fontSize="11" fill={C.soft}>
          group tally from the facts raised so far
        </text>
      </svg>
      <p className="mt-1 text-sm">
        Facts raised: <strong className="tabular-nums">{raisedFacts.length}</strong> of {FACTS.length}. The group now favours <strong>{lead}</strong>.{" "}
        <span className="text-muted">With everything pooled: A {allA > 0 ? `+${allA}` : allA}, B +{allB}.</span>
      </p>
    </Frame>
  );
}
