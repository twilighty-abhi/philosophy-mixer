"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Part = "capability" | "opportunity" | "motivation";

const QUESTIONS: { id: string; part: Part; sub: string; q: string }[] = [
  { id: "pc", part: "capability", sub: "Physical capability", q: "Do I have the physical skill and stamina to do it?" },
  { id: "yc", part: "capability", sub: "Psychological capability", q: "Do I know how to do it, and can I remember to?" },
  { id: "po", part: "opportunity", sub: "Physical opportunity", q: "Do I have the time, place, equipment and money it needs?" },
  { id: "so", part: "opportunity", sub: "Social opportunity", q: "Do the people around me make it easy, or at least not harder?" },
  { id: "rm", part: "motivation", sub: "Reflective motivation", q: "When I think it through, do I really want to, and have I made a plan?" },
  { id: "am", part: "motivation", sub: "Automatic motivation", q: "In the moment, do I feel like it, or does a habit or craving pull me elsewhere?" },
];

const SCORE = { yes: 2, partly: 1, no: 0 } as const;
type Answer = keyof typeof SCORE;

const FIX: Record<Part, { types: string; try: string }> = {
  capability: {
    types: "Training and education: build the skill or knowledge.",
    try: "Break it into a smaller version you can already do; learn the one step you are missing; set a prompt so you remember.",
  },
  opportunity: {
    types: "Restructuring the environment: change what is around you.",
    try: "Put what you need where you will see it; remove a barrier; block out a fixed time; find one person who does it with you.",
  },
  motivation: {
    types: "Persuasion or incentives, and plans that do not rely on in-the-moment willpower.",
    try: "Write down why it matters to you; set a specific goal and track it; use an if-then plan (next lesson) for the moments you usually give in.",
  },
};

export function ComBPlanner() {
  const [behaviour, setBehaviour] = useState("");
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const done = QUESTIONS.every((q) => answers[q.id]);

  const parts: Part[] = ["capability", "opportunity", "motivation"];
  const totals = parts.map((p) => {
    const qs = QUESTIONS.filter((q) => q.part === p);
    const got = qs.reduce((s, q) => s + (answers[q.id] ? SCORE[answers[q.id]] : 0), 0);
    return { part: p, score: got / (qs.length * 2) };
  });
  const weakest = [...totals].sort((a, b) => a.score - b.score)[0];
  const weakSubs = QUESTIONS.filter((q) => answers[q.id] === "no").map((q) => q.sub);
  const label = behaviour.trim() || "your behaviour";

  return (
    <Frame
      title="Diagnose a stuck behaviour with COM-B"
      caption="A simplified teaching version of COM-B and the Behaviour Change Wheel (Michie, van Stralen and West 2011), not the official tool. It points you at the weakest of the three conditions. The suggested fixes are starting points, not a validated prescription."
    >
      <label className="block text-sm">
        <span className="text-muted">One concrete behaviour (not &quot;be healthier&quot;, but &quot;walk 20 minutes after lunch&quot;)</span>
        <input
          type="text"
          value={behaviour}
          onChange={(e) => setBehaviour(e.target.value)}
          placeholder="walk 20 minutes after lunch"
          className="mt-1 w-full rounded-lg border border-line bg-transparent px-3 py-2"
        />
      </label>
      <ol className="mt-3 space-y-2">
        {QUESTIONS.map((q, i) => (
          <li key={q.id} className="rounded-lg border border-line p-3">
            <p className="text-sm">
              <span className="text-muted">
                {i + 1}. {q.sub}:
              </span>{" "}
              {q.q}
            </p>
            <div className="mt-2 flex gap-2">
              {(Object.keys(SCORE) as Answer[]).map((a) => (
                <Pill key={a} active={answers[q.id] === a} onClick={() => setAnswers((s) => ({ ...s, [q.id]: a }))}>
                  {a === "yes" ? "Yes" : a === "partly" ? "Partly" : "No"}
                </Pill>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <svg
        viewBox="0 0 640 130"
        className="mt-3 w-full"
        role="img"
        aria-label={`Scores for ${label}: ${totals.map((t) => `${t.part} ${Math.round(t.score * 100)}%`).join(", ")}.`}
      >
        {totals.map((t, i) => {
          const yy = 10 + i * 40;
          const isWeak = done && t.part === weakest.part;
          return (
            <g key={t.part}>
              <text x={0} y={yy + 16} fontSize="13" fontWeight={isWeak ? 700 : 400} fill="currentColor">
                {t.part[0].toUpperCase() + t.part.slice(1)}
              </text>
              <rect x={120} y={yy} width={440} height={22} rx={4} fill={C.grid} />
              <rect x={120} y={yy} width={440 * t.score} height={22} rx={4} fill={isWeak ? C.bad : C.a} style={{ transition: "width 300ms" }} />
              <text x={570} y={yy + 16} fontSize="12" fill="currentColor">
                {Math.round(t.score * 100)}%
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 text-sm" aria-live="polite">
        {done ? (
          <div className="space-y-1">
            <p>
              Weakest condition for <strong>{label}</strong>: <strong style={{ color: C.bad }}>{weakest.part}</strong>
              {weakSubs.length > 0 && <> (you answered no on: {weakSubs.join(", ").toLowerCase()})</>}.
            </p>
            <p>
              <span className="text-muted">Type of fix:</span> {FIX[weakest.part].types}
            </p>
            <p>
              <span className="text-muted">Things to try:</span> {FIX[weakest.part].try}
            </p>
            {weakest.score >= 0.99 && <p className="text-muted">All three look strong. If it still is not happening, check whether you are answering for a typical day or a good day.</p>}
          </div>
        ) : (
          <p className="text-muted">Answer all six questions to see which condition is weakest.</p>
        )}
      </div>
    </Frame>
  );
}
