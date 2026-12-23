"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A guided introspection exercise echoing Hume (Treatise I.iv.6). The learner looks inward and logs
// what they find. Every ordinary category is a particular perception; the last option asks them to
// describe a self found apart from any perception.

const KINDS = [
  { id: "thought", label: "A thought or a sentence in my head" },
  { id: "feeling", label: "A feeling or mood" },
  { id: "body", label: "A bodily sensation (warmth, an itch, breathing)" },
  { id: "image", label: "A mental image" },
  { id: "memory", label: "A memory" },
  { id: "sound", label: "A sound or something I can see" },
];

export function IntrospectionHunt() {
  const [found, setFound] = useState<string[]>([]);
  const [selfClaim, setSelfClaim] = useState(false);
  const [describe, setDescribe] = useState("");
  const counts = KINDS.map((k) => ({ ...k, n: found.filter((f) => f === k.id).length }));
  const total = found.length;
  const max = Math.max(1, ...counts.map((c) => c.n));

  return (
    <Frame
      title="Try it: look for yourself"
      caption="An exercise, not an experiment. Close your eyes for a few seconds at a time. Each time you notice something, open them and log it. Try to catch the one who is noticing."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {KINDS.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setFound((f) => [...f, k.id])}
            className="rounded-lg border border-line px-3 py-2 text-left text-sm hover:border-foreground/40"
          >
            {k.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSelfClaim(true)}
          aria-pressed={selfClaim}
          className="rounded-lg border px-3 py-2 text-left text-sm sm:col-span-2"
          style={{ borderColor: C.b }}
        >
          The self itself, on its own, with no thought, feeling or sensation attached
        </button>
      </div>

      <svg viewBox="0 0 560 130" className="mt-4 w-full" role="img" aria-label={`You have logged ${total} items: ${counts.filter((c) => c.n > 0).map((c) => `${c.n} ${c.id}`).join(", ") || "none yet"}.`}>
        {counts.map((c, i) => {
          const x = 20 + i * 90;
          const h = (c.n / max) * 80;
          return (
            <g key={c.id}>
              <rect x={x} y={100 - h} width={60} height={h} fill={C.a} rx={3} />
              <text x={x + 30} y={95 - h} textAnchor="middle" fontSize="11" fill="currentColor">
                {c.n > 0 ? c.n : ""}
              </text>
              <text x={x + 30} y={118} textAnchor="middle" fontSize="11" fill={C.soft}>
                {c.id}
              </text>
            </g>
          );
        })}
        <line x1={10} x2={550} y1={100} y2={100} stroke={C.soft} />
      </svg>

      {total > 0 && !selfClaim && (
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          {total} {total === 1 ? "item" : "items"} logged. Every one is a particular perception. Keep looking: can you find the one who has them?
        </p>
      )}

      {selfClaim && (
        <div className="mt-3 rounded-lg border border-line p-4 text-sm">
          <label className="block">
            <span className="font-medium">Describe what you found. What was it like?</span>
            <textarea
              value={describe}
              onChange={(e) => setDescribe(e.target.value)}
              rows={2}
              className="mt-2 w-full rounded border border-line bg-transparent p-2"
            />
          </label>
          {describe.trim().length > 0 && (
            <p className="mt-2" aria-live="polite">
              Look at your description. If it mentions any quality at all (a feeling of being here, a sense of looking out from behind the eyes, a stillness), Hume would say you have found another perception, not a self apart from perceptions. If you could not describe anything, that is his point too. Critics reply that failing to find the self by looking inward does not show there is no self doing the looking.
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        className="mt-3 text-sm text-accent underline underline-offset-2"
        onClick={() => {
          setFound([]);
          setSelfClaim(false);
          setDescribe("");
        }}
      >
        Start again
      </button>
    </Frame>
  );
}
