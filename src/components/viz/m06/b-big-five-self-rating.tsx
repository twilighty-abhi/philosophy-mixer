"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// A ten-item self-rating written for this course as a demonstration. It is NOT a validated
// test: the items are illustrative, there are only two per trait, and there are no norms,
// so scores are shown on the raw 1 to 5 scale, not as percentiles. Nothing is saved.
type Trait = "O" | "C" | "E" | "A" | "N";

const TRAITS: { key: Trait; name: string; low: string; high: string }[] = [
  { key: "O", name: "Openness", low: "conventional", high: "curious, imaginative" },
  { key: "C", name: "Conscientiousness", low: "spontaneous, disorganised", high: "organised, disciplined" },
  { key: "E", name: "Extraversion", low: "reserved", high: "sociable, energetic" },
  { key: "A", name: "Agreeableness", low: "challenging, sceptical", high: "cooperative, trusting" },
  { key: "N", name: "Neuroticism", low: "emotionally stable", high: "prone to negative emotion" },
];

const ITEMS: { id: string; trait: Trait; text: string; reversed: boolean }[] = [
  { id: "o1", trait: "O", text: "I enjoy thinking about abstract ideas and trying new things.", reversed: false },
  { id: "c1", trait: "C", text: "I keep my things in order and finish tasks on time.", reversed: false },
  { id: "e1", trait: "E", text: "I feel energised by being around lots of people.", reversed: false },
  { id: "a1", trait: "A", text: "I go out of my way to help and cooperate with others.", reversed: false },
  { id: "n1", trait: "N", text: "I often feel anxious or worried.", reversed: false },
  { id: "o2", trait: "O", text: "I prefer familiar routines to variety.", reversed: true },
  { id: "c2", trait: "C", text: "I often leave things until the last minute.", reversed: true },
  { id: "e2", trait: "E", text: "In a group, I prefer to stay in the background.", reversed: true },
  { id: "a2", trait: "A", text: "I am quick to find fault with other people.", reversed: true },
  { id: "n2", trait: "N", text: "I stay calm under pressure.", reversed: true },
];

const SCALE = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

export function BigFiveSelfRating() {
  const [ans, setAns] = useState<Record<string, number>>({});
  const answered = Object.keys(ans).length;

  const scores = TRAITS.map((t) => {
    const vals = ITEMS.filter((it) => it.trait === t.key && ans[it.id] !== undefined).map((it) =>
      it.reversed ? 6 - ans[it.id] : ans[it.id],
    );
    return { ...t, score: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null, n: vals.length };
  });

  const W = 640;
  const ROW = 44;
  const L = 170;
  const R = 20;
  const H = TRAITS.length * ROW + 30;
  const sx = (v: number) => L + ((v - 1) / 4) * (W - L - R);
  const summary = scores.map((s) => `${s.name} ${s.score === null ? "not yet rated" : s.score.toFixed(1)}`).join(", ");

  return (
    <Frame
      title="Try it: a ten-item Big Five self-rating"
      caption="A demonstration written for this course, not a validated personality test. Real inventories use many more items per trait, are checked for reliability and validity, and compare you with a reference group. With two items each and no norms, these scores are rough and shown on the raw 1 to 5 scale. Nothing you enter is saved."
    >
      <ol className="space-y-3 text-sm">
        {ITEMS.map((it, i) => (
          <li key={it.id}>
            <fieldset>
              <legend>
                {i + 1}. {it.text}
              </legend>
              <div className="mt-1 flex flex-wrap gap-1">
                {SCALE.map((label, k) => {
                  const v = k + 1;
                  const on = ans[it.id] === v;
                  return (
                    <label
                      key={v}
                      className={`cursor-pointer rounded-full border px-2 py-0.5 text-xs has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-offset-1 ${on ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
                    >
                      <input
                        type="radio"
                        name={`bf-${it.id}`}
                        value={v}
                        checked={on}
                        onChange={() => setAns((a) => ({ ...a, [it.id]: v }))}
                        className="sr-only"
                      />
                      {label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={`Your rough profile on a 1 to 5 scale: ${summary}.`}>
        {[1, 2, 3, 4, 5].map((g) => (
          <g key={g}>
            <line x1={sx(g)} x2={sx(g)} y1={4} y2={H - 22} stroke={g === 3 ? C.soft : C.grid} strokeDasharray={g === 3 ? "4 4" : undefined} />
            <text x={sx(g)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.soft}>
              {g}
            </text>
          </g>
        ))}
        {scores.map((s, i) => {
          const cy = 10 + i * ROW + ROW / 2 - 6;
          return (
            <g key={s.key}>
              <text x={L - 10} y={cy - 2} textAnchor="end" fontSize="13" fill="currentColor">
                {s.name}
              </text>
              <text x={L - 10} y={cy + 13} textAnchor="end" fontSize="10" fill={C.soft}>
                {s.low} to {s.high}
              </text>
              <line x1={sx(1)} x2={sx(5)} y1={cy} y2={cy} stroke={C.grid} strokeWidth="8" strokeLinecap="round" />
              {s.score !== null && (
                <>
                  <line x1={sx(3)} x2={sx(s.score)} y1={cy} y2={cy} stroke={C.a} strokeWidth="8" strokeLinecap="round" />
                  <circle cx={sx(s.score)} cy={cy} r="7" fill={C.a} style={{ transition: "cx 250ms ease" }} />
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm" aria-live="polite">
        <p>
          {answered < ITEMS.length ? (
            <span className="text-muted">
              {answered} of {ITEMS.length} answered. Each trait appears once you rate one of its items.
            </span>
          ) : (
            <span>
              Each trait is a dimension, so you land somewhere along each line, not in a box. The dashed line is the scale midpoint, not the
              population average.
            </span>
          )}
        </p>
        {answered > 0 && (
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setAns({})}>
            Clear
          </button>
        )}
      </div>
    </Frame>
  );
}
