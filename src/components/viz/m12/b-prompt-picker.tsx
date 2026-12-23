"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill, Slider } from "../shared";
import { LessonLinks } from "./b-lesson-links";
import { PROMPTS, type Interest } from "./b-prompts-data";

// Prompt matchmaker. The learner sets how interested they are in four broad areas; prompts are ranked
// by a simple weighted match. Picking a prompt shows its modules, its tension, lessons to reread and
// any example evidence the brief attaches to it. The ranking is a convenience, not a recommendation engine.

const AREAS: { id: Interest; label: string }[] = [
  { id: "brain", label: "Brain and biology" },
  { id: "behaviour", label: "Behaviour and society" },
  { id: "philosophy", label: "Philosophy" },
  { id: "applied", label: "Everyday life" },
];

const BADGE_COLOUR: Record<string, string> = { replicated: C.good, mixed: C.b, disputed: C.b, failed: C.bad, "not-tested": C.a };

export function PromptPicker() {
  const [w, setW] = useState<Record<Interest, number>>({ brain: 2, behaviour: 2, philosophy: 2, applied: 2 });
  const [sel, setSel] = useState<number | null>(null);

  const ranked = useMemo(
    () =>
      PROMPTS.map((p, i) => ({ i, score: AREAS.reduce((s, a) => s + (p.tags[a.id] ?? 0) * w[a.id], 0) }))
        .sort((a, b) => b.score - a.score || a.i - b.i),
    [w],
  );
  const top = ranked.slice(0, 3).map((r) => r.i);
  const cur = sel === null ? null : PROMPTS[sel];

  return (
    <Frame
      title="Choose it: which question will you write about?"
      caption="The ranking is a simple match between your interests and rough tags on each prompt. The lessons listed are a starting point for rereading; check each study's badge in its lesson before you rely on it."
    >
      <div className="space-y-2">
        {AREAS.map((a) => (
          <Slider key={a.id} label={a.label} value={w[a.id]} min={0} max={4} step={1} onChange={(v) => setW((x) => ({ ...x, [a.id]: v }))} format={(v) => ["none", "a little", "some", "a lot", "most"][v]} />
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Best matches for you:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {top.map((i) => (
          <Pill key={i} active={sel === i} onClick={() => setSel(i)}>
            {PROMPTS[i].q}
          </Pill>
        ))}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted">All {PROMPTS.length} prompts</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-6">
          {PROMPTS.map((p, i) => (
            <li key={i}>
              <button type="button" onClick={() => setSel(i)} className={`text-left underline-offset-2 hover:underline ${sel === i ? "font-semibold" : ""}`}>
                {p.q}
              </button>
            </li>
          ))}
        </ol>
      </details>

      {cur && (
        <div className="mt-4 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p className="text-base font-semibold">{cur.q}</p>
          <p className="mt-1 text-muted">{cur.modules}</p>
          <p className="mt-2">
            <strong>Tension to explore:</strong> {cur.tension}
          </p>
          <p className="mt-3 font-medium">Lessons to reread</p>
          <LessonLinks className="mt-1" codes={cur.reread} />
          {cur.evidence && (
            <>
              <p className="mt-3 font-medium">Example evidence already checked in this module</p>
              <ul className="mt-1 space-y-1">
                {cur.evidence.map((e) => (
                  <li key={e.who}>
                    <span className="rounded border px-1.5 py-0.5 text-xs" style={{ borderColor: BADGE_COLOUR[e.badge], color: BADGE_COLOUR[e.badge] }}>
                      {e.badge}
                    </span>{" "}
                    {e.who}: {e.note}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </Frame>
  );
}
