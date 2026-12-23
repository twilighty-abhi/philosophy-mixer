"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// The learner rates how much each kind of change would make someone a different person,
// then compares their ordering with the published pattern from Strohminger and Nichols (2014):
// moral traits judged most essential; memory (especially emotional and autobiographical) fairly
// important; lower-level cognition and perception least. The paper's numbers are not given in the
// brief, so the comparison is by rank tier only. Example changes are illustrations written for this course.

type Tier = "most" | "middle" | "least";

const ITEMS: { id: string; label: string; example: string; tier: Tier }[] = [
  { id: "moral", label: "Moral character", example: "After an accident, a kind and honest friend becomes cruel and dishonest.", tier: "most" },
  { id: "auto", label: "Autobiographical memory", example: "The friend can no longer remember the events of their own life.", tier: "middle" },
  { id: "emo", label: "Emotional memory", example: "The friend remembers events, but not how any of them felt.", tier: "middle" },
  { id: "perc", label: "Perception", example: "The friend can no longer see colours.", tier: "least" },
  { id: "cog", label: "Lower-level cognition", example: "The friend can no longer do simple mental arithmetic.", tier: "least" },
];

const TIER_LABEL: Record<Tier, string> = {
  most: "judged most essential",
  middle: "fairly important",
  least: "least essential",
};

const W = 640;
const ROW = 34;

export function MoralSelfRater() {
  const [ratings, setRatings] = useState<Record<string, number>>(Object.fromEntries(ITEMS.map((i) => [i.id, 50])));
  const [show, setShow] = useState(false);
  const sorted = [...ITEMS].sort((a, b) => ratings[b.id] - ratings[a.id]);
  const top = sorted[0];
  const H = ITEMS.length * ROW + 30;
  const bx = (v: number) => 180 + (v / 100) * 180;

  return (
    <Frame
      title="Try it: what would make your friend a different person?"
      caption="Your ratings against the published pattern from Strohminger and Nichols (2014), shown by rank only: the brief does not give the paper's numbers. The example changes were written for this course."
    >
      <p className="text-sm text-muted">Rate each change: 0 means &quot;still exactly the same person&quot;, 100 means &quot;no longer the same person at all&quot;.</p>
      <div className="mt-3 space-y-3">
        {ITEMS.map((it) => (
          <div key={it.id}>
            <Slider
              label={it.label}
              value={ratings[it.id]}
              min={0}
              max={100}
              step={5}
              onChange={(v) => setRatings((r) => ({ ...r, [it.id]: v }))}
            />
            <p className="ml-0 mt-1 text-xs text-muted sm:ml-44">{it.example}</p>
          </div>
        ))}
      </div>
      <button type="button" className="mt-4 rounded border border-line px-3 py-1 text-sm" onClick={() => setShow(true)}>
        Compare with the published pattern
      </button>

      {show && (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-4 w-full"
            role="img"
            aria-label={`Your ratings, highest first: ${sorted.map((s) => `${s.label} ${ratings[s.id]}`).join(", ")}. Published pattern: moral character judged most essential, memory fairly important, perception and lower-level cognition least.`}
          >
            {sorted.map((it, k) => {
              const y = 8 + k * ROW;
              const col = it.tier === "most" ? C.b : it.tier === "middle" ? C.a : C.soft;
              return (
                <g key={it.id}>
                  <text x={0} y={y + 15} fontSize="12" fill="currentColor">
                    {it.label}
                  </text>
                  <rect x={180} y={y + 2} width={bx(ratings[it.id]) - 180} height={18} rx={3} fill={col} fillOpacity={0.85} />
                  <text x={bx(ratings[it.id]) + 6} y={y + 15} fontSize="11" fill="currentColor">
                    {ratings[it.id]} · published: {TIER_LABEL[it.tier]}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-2 text-sm" aria-live="polite">
            {top.tier === "most"
              ? "Your top-rated change was moral character, matching the published pattern: across five experiments, changes to moral traits were judged to change who someone is more than changes to memory or to perception and lower-level cognition."
              : `Your top-rated change was ${top.label.toLowerCase()}. In the published experiments, moral traits came out on top, with memory fairly important and perception and lower-level cognition least. A general pattern does not have to describe every individual.`}{" "}
            A separate 2015 study, of patients with frontotemporal dementia, Alzheimer&apos;s disease and ALS, found the same theme in real cases: damage to moral functioning drove perceived identity change, while amnesia had no measurable effect.
          </p>
          <button
            type="button"
            className="mt-2 text-sm text-accent underline underline-offset-2"
            onClick={() => {
              setRatings(Object.fromEntries(ITEMS.map((i) => [i.id, 50])));
              setShow(false);
            }}
          >
            Start again
          </button>
        </>
      )}
    </Frame>
  );
}
