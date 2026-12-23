"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Tag = "research" | "myth" | "habit";

const TAGS: Record<Tag, { label: string; short: string; colour: string }> = {
  research: { label: "Backed by research", short: "backed by research", colour: C.good },
  myth: { label: "Not supported: myth or metaphor", short: "myth or metaphor", colour: C.bad },
  habit: { label: "Habit advice, not about dopamine", short: "habit advice", colour: C.a },
};

const CLAIMS: { text: string; tag: Tag; why: string }[] = [
  {
    text: "Your phone gives you a dopamine hit every time it buzzes.",
    tag: "myth",
    why: "Exciting or rewarding things probably alter dopamine signalling, but nobody can measure a 'hit' from a phone from outside the brain, and the signal is not a dose of pleasure. The phrase mixes up wanting, expectation and enjoyment.",
  },
  {
    text: "Dopamine is the pleasure chemical, so you are addicted to pleasure.",
    tag: "myth",
    why: "Rats with up to 99% of dopamine depleted in key areas still showed normal taste reactions of liking. Dopamine is more about wanting, learning and effort; liking depends on small hedonic hotspots.",
  },
  {
    text: "In animal studies, dopamine neurons come to respond to cues that predict a reward.",
    tag: "research",
    why: "This is the standard account of the prediction-error recordings, and the broad idea has held up across many labs and species. Applying it to your own phone's sounds is a plausible extension, not a measurement.",
  },
  {
    text: "Scrolling all day drains your dopamine until you run dry.",
    tag: "myth",
    why: "No evidence supports running out of dopamine through ordinary behaviour. It is a metaphor presented as chemistry.",
  },
  {
    text: "A 24-hour dopamine detox resets your reward system.",
    tag: "myth",
    why: "No peer-reviewed study was found showing that these practices lower dopamine or reset anything. Even the method's originator said the name was not meant literally.",
  },
  {
    text: "Turn off notifications and keep your phone in another room.",
    tag: "habit",
    why: "Reasonable advice, but for behavioural reasons: fewer cues means fewer triggers for a habit (week 5 covers habits). It works, if it works, without any dopamine 'reset'.",
  },
  {
    text: "Dopamine is involved in effort and in how willing you are to work for something.",
    tag: "research",
    why: "Hamid and colleagues (2016) found that changing dopamine altered rats' willingness to work, and Salamone and Correa (2012) list effort among its roles. Human parallels are less certain.",
  },
  {
    text: "Schedule set breaks from the habits you want to cut back on.",
    tag: "habit",
    why: "Sensible habit advice. Any benefit would come from changing routines and cue exposure, not from cleansing a neurotransmitter.",
  },
];

export function DopamineClaimChecker() {
  const [picks, setPicks] = useState<Record<number, Tag>>({});
  const [checked, setChecked] = useState(false);
  const all = CLAIMS.every((_, i) => picks[i]);
  const right = CLAIMS.filter((c, i) => picks[i] === c.tag).length;

  const W = 600;
  const counts = (Object.keys(TAGS) as Tag[]).map((t) => ({ t, n: CLAIMS.filter((c) => c.tag === t).length }));
  const segs = counts.map((c, i) => ({
    ...c,
    x: (counts.slice(0, i).reduce((s, d) => s + d.n, 0) / CLAIMS.length) * W,
    w: (c.n / CLAIMS.length) * W,
  }));

  return (
    <Frame
      title="Try it: take apart a viral post about dopamine"
      caption="A made-up social media post, assembled from common claims. Tag each sentence, then check. The feedback draws on the studies in this lesson and the last one."
    >
      <ol className="space-y-3">
        {CLAIMS.map((c, i) => {
          const pick = picks[i];
          const ok = pick === c.tag;
          return (
            <li key={i} className="rounded-lg border border-line p-3 text-sm">
              <p>
                <span className="mr-2 font-mono text-muted">{i + 1}.</span>&ldquo;{c.text}&rdquo;
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Tag for sentence ${i + 1}`}>
                {(Object.keys(TAGS) as Tag[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={pick === t}
                    onClick={() => {
                      setPicks((p) => ({ ...p, [i]: t }));
                      setChecked(false);
                    }}
                    className={`rounded-full border px-3 py-1 text-xs ${pick === t ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                  >
                    {TAGS[t].label}
                  </button>
                ))}
              </div>
              {checked && pick && (
                <p className="mt-2" style={{ color: ok ? C.good : C.bad }}>
                  {ok ? "Right. " : `Better tag: ${TAGS[c.tag].label.toLowerCase()}. `}
                  <span className="text-foreground">{c.why}</span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          disabled={!all}
          onClick={() => setChecked(true)}
          className="rounded-full border border-foreground px-3 py-1 disabled:opacity-40"
        >
          Check my tags
        </button>
        {!all && <span className="text-muted">Tag all {CLAIMS.length} sentences first.</span>}
        {checked && (
          <span aria-live="polite">
            {right} of {CLAIMS.length} tagged as the evidence suggests.
          </span>
        )}
      </div>
      {checked && (
        <>
          <p className="mt-4 text-sm font-semibold">How much of the post holds up</p>
          <svg
            viewBox={`0 0 ${W} 54`}
            className="mt-1 w-full"
            role="img"
            aria-label={`Of ${CLAIMS.length} sentences: ${counts.map((c) => `${c.n} ${TAGS[c.t].label.toLowerCase()}`).join(", ")}.`}
          >
            {segs.map(({ t, n, x, w }) => {
              return (
                <g key={t}>
                  <rect x={x} y={0} width={w - 2} height={28} rx="4" fill={TAGS[t].colour} />
                  <text x={x + w / 2} y={19} textAnchor="middle" fontSize="13" fill="#fff" fontWeight={600}>
                    {n}
                  </text>
                  <text x={x + 4} y={46} fontSize="11" fill={C.soft}>
                    {TAGS[t].short}
                  </text>
                </g>
              );
            })}
          </svg>
        </>
      )}
    </Frame>
  );
}
