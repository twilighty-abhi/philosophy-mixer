"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Rule-based practice: arrange the parts of a correction. The rules follow the recommendations summarised
// by Lewandowsky et al. (2012) and Ecker et al. (2022). The story is invented.
type PartId = "fact" | "warn" | "explain" | "alt" | "repeat";

const PARTS: Record<PartId, { tag: string; text: string }> = {
  fact: { tag: "Fact", text: "The Harbour Road warehouse fire was not caused by paint or gas cylinders. There were none in the building." },
  warn: { tag: "Warning, then the myth once", text: "Watch out for an early report you may have seen, which claimed that paint and gas cylinders stored inside caused the fire." },
  explain: { tag: "Why the myth is wrong", text: "That report was a guess made before investigators entered the building. When they did, the storeroom was empty." },
  alt: { tag: "Alternative explanation", text: "Investigators traced the fire to faulty wiring. It spread through stacks of plastic packaging, which is what produced the thick black smoke." },
  repeat: { tag: "Myth repeated again", text: "So remember: people said paint and gas cylinders, paint and gas cylinders, caused the fire." },
};

const START: PartId[] = ["warn", "repeat", "explain", "fact", "alt"];

function assess(order: PartId[]) {
  const pos = (p: PartId) => order.indexOf(p);
  const notes: { ok: boolean; text: string }[] = [];
  notes.push(
    order[0] === "fact"
      ? { ok: true, text: "It leads with the fact, so the first thing a reader meets is what is true." }
      : { ok: false, text: "Lead with the fact. Starting with anything else puts the myth, or a story about it, first." },
  );
  notes.push(
    pos("warn") === -1
      ? { ok: true, text: "No warning-and-myth step. That avoids repeating the myth, but readers may not recognise which claim is being corrected." }
      : pos("explain") === -1 || pos("warn") < pos("explain")
        ? { ok: true, text: "The myth is flagged with a warning before it is mentioned." }
        : { ok: false, text: "The explanation comes before the reader has been told which claim is false. Warn, state the myth once, then explain." },
  );
  notes.push(
    pos("explain") !== -1
      ? { ok: true, text: "It explains why the myth is wrong, not only that it is." }
      : { ok: false, text: "Add the explanation of why the myth is wrong. A bare denial gives readers no reason to drop the claim." },
  );
  notes.push(
    pos("alt") !== -1
      ? { ok: true, text: "It offers an alternative that fills the gap: something else now explains the smoke." }
      : { ok: false, text: "No alternative. The retraction leaves a hole in the story, and the old cause is likely to creep back in to fill it." },
  );
  notes.push(
    pos("repeat") === -1
      ? { ok: true, text: "The myth is not repeated over and over." }
      : { ok: false, text: "Remove the extra repetition. Repeating a myth many times makes it more familiar, and familiar claims feel truer." },
  );
  return notes;
}

export function CorrectionBuilder() {
  const [order, setOrder] = useState<PartId[]>(START);
  const unused = (Object.keys(PARTS) as PartId[]).filter((p) => !order.includes(p));
  const notes = assess(order);
  const score = notes.filter((n) => n.ok).length;

  function move(k: number, d: -1 | 1) {
    const j = k + d;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[k], next[j]] = [next[j], next[k]];
    setOrder(next);
  }

  return (
    <Frame
      title="Try it: build a correction"
      caption="A practice tool with an invented story. The checks are rules of thumb drawn from published reviews (Lewandowsky and colleagues 2012; Ecker and colleagues 2022), not a measured score of how well this correction would work."
    >
      <p className="text-sm text-muted">Reorder the parts with the arrows. Remove any part that should not be there, and add back any that is missing.</p>
      <ol className="mt-3 space-y-2">
        {order.map((p, k) => (
          <li key={p} className="flex items-start gap-2 rounded-lg border border-line p-2 text-sm">
            <span className="mt-0.5 w-5 shrink-0 text-right tabular-nums text-muted">{k + 1}.</span>
            <span className="flex-1">
              <strong>{PARTS[p].tag}.</strong> {PARTS[p].text}
            </span>
            <span className="flex shrink-0 gap-1">
              <button type="button" aria-label={`Move ${PARTS[p].tag} up`} className="rounded border border-line px-2" onClick={() => move(k, -1)} disabled={k === 0}>
                ↑
              </button>
              <button
                type="button"
                aria-label={`Move ${PARTS[p].tag} down`}
                className="rounded border border-line px-2"
                onClick={() => move(k, 1)}
                disabled={k === order.length - 1}
              >
                ↓
              </button>
              <button type="button" aria-label={`Remove ${PARTS[p].tag}`} className="rounded border border-line px-2" onClick={() => setOrder(order.filter((q) => q !== p))}>
                ✕
              </button>
            </span>
          </li>
        ))}
      </ol>
      {unused.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="text-muted">Add back:</span>
          {unused.map((p) => (
            <button key={p} type="button" className="rounded-full border border-line px-3 py-0.5" onClick={() => setOrder([...order, p])}>
              + {PARTS[p].tag}
            </button>
          ))}
        </div>
      )}
      <div className="mt-4 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p className="font-semibold">
          {score} of {notes.length} checks met
        </p>
        <ul className="mt-2 space-y-1">
          {notes.map((n, k) => (
            <li key={k}>
              <span style={{ color: n.ok ? C.good : C.bad }}>{n.ok ? "✓" : "✗"}</span> {n.text}
            </li>
          ))}
        </ul>
      </div>
      <button type="button" className="mt-2 text-sm text-accent underline underline-offset-2" onClick={() => setOrder(START)}>
        Start again
      </button>
    </Frame>
  );
}
