"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Each value is the core of one school's answer as summarised in this module (unit 11b, lesson 8.3).
const VALUES = [
  { key: "virtue", value: "Being a good person is enough, whatever happens to me", school: "Stoics", week: "week 5", note: "Virtue suffices; outcomes outside your control do not decide whether you flourish." },
  { key: "calm", value: "A calm, pleasant life with simple pleasures and friends", school: "Epicurus", week: "week 5", note: "Tranquil pleasure, reached by wanting less and removing groundless fears." },
  { key: "authentic", value: "Living authentically and owning my choices, even when it is uncomfortable", school: "Existentialists", week: "week 6", note: "Authenticity and responsibility matter more than comfort." },
  { key: "craving", value: "Freedom from craving and grasping", school: "Buddhism", week: "week 7", note: "The aim is the end of dukkha, through ethics, mental training and insight." },
  { key: "roles", value: "Fulfilling my roles and relationships well", school: "Confucian thought", week: "week 7", note: "A relational self, cultivated through ritual, learning and good models." },
  { key: "purpose", value: "Having a purpose, and a life that makes sense to me", school: "Meaning research", week: "lesson 8.1", note: "Purpose and coherence, two of the three components of felt meaning." },
  { key: "flourish", value: "Doing excellent things over a whole life, with enough health, friends and resources", school: "Aristotle", week: "this lesson", note: "Eudaimonia: virtuous activity over a complete life, with enough external goods." },
];

const LEVELS = [
  { k: 2, label: "Central to me" },
  { k: 1, label: "Matters somewhat" },
  { k: 0, label: "Not for me" },
];

export function GoodLifeSort() {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const rated = Object.keys(ratings).length;
  const done = rated === VALUES.length;
  const sorted = [...VALUES].sort((a, b) => (ratings[b.key] ?? -1) - (ratings[a.key] ?? -1));
  const central = VALUES.filter((v) => ratings[v.key] === 2);
  const W = 640;
  const rowH = 26;
  const H = 10 + rowH * VALUES.length;

  return (
    <Frame
      title="Which answers to the good life pull at you?"
      caption="A reflection tool, not a personality test: it scores nothing and saves nothing. Each statement is a one-line summary of one school's answer as covered in this module."
    >
      <ol className="space-y-3 text-sm">
        {VALUES.map((v, i) => (
          <li key={v.key}>
            <p>
              {i + 1}. {v.value}
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <Pill key={l.k} active={ratings[v.key] === l.k} onClick={() => setRatings((r) => ({ ...r, [v.key]: l.k }))}>
                  {l.label}
                </Pill>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={done ? `Your ratings: ${sorted.map((v) => `${v.school} ${LEVELS.find((l) => l.k === ratings[v.key])?.label}`).join("; ")}.` : `${rated} of ${VALUES.length} statements rated.`}
      >
        {sorted.map((v, i) => {
          const y = 6 + i * rowH;
          const r = ratings[v.key];
          const w = r === undefined ? 0 : ((r + 1) / 3) * (W - 220);
          return (
            <g key={v.key}>
              <text x={150} y={y + 15} textAnchor="end" fontSize="12" fill={r === undefined ? C.soft : "currentColor"}>
                {v.school}
              </text>
              <rect x={160} y={y + 3} width={W - 220} height={16} rx="4" fill={C.grid} />
              {r !== undefined && <rect x={160} y={y + 3} width={w} height={16} rx="4" fill={r === 2 ? C.good : r === 1 ? C.a : C.soft} />}
            </g>
          );
        })}
      </svg>
      {done && (
        <div className="mt-3 space-y-2 text-sm" aria-live="polite">
          {central.length === 0 ? (
            <p>You marked nothing as central. That is an answer too: perhaps none of these summaries captures what you care about, which is worth putting into your own words.</p>
          ) : (
            <>
              <p>
                <strong>Marked central:</strong> {central.map((v) => v.school).join(", ")}.
              </p>
              <ul className="list-disc space-y-1 pl-5">
                {central.map((v) => (
                  <li key={v.key}>
                    <strong>{v.school}</strong> ({v.week}): {v.note}
                  </li>
                ))}
              </ul>
              {central.length > 1 && (
                <p>
                  These schools disagree sharply about what matters and what can be changed. Where two of your choices pull in different directions, for example calm against authenticity, that tension is worth naming in your written statement.
                </p>
              )}
            </>
          )}
          <button type="button" className="text-accent underline underline-offset-2" onClick={() => setRatings({})}>
            Start again
          </button>
        </div>
      )}
    </Frame>
  );
}
