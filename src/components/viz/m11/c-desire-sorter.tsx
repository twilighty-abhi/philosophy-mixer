"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Kind = "nn" | "nu" | "empty";

const KINDS: { id: Kind; label: string; short: string; note: string; colour: string }[] = [
  { id: "nn", label: "Natural and necessary", short: "Necessary", note: "Easy to satisfy. Needed for happiness. Satisfy these.", colour: C.good },
  { id: "nu", label: "Natural but unnecessary", short: "Unnecessary", note: "Add variety, not more happiness. Allow some.", colour: C.a },
  { id: "empty", label: "Neither natural nor necessary", short: "Empty", note: "No natural limit, so never filled. Bring anxiety. Drop these.", colour: C.bad },
];

// Classifications follow the examples Epicurus's scheme is usually illustrated with:
// food, shelter and friendship; luxury food; fame, power and vast wealth.
const ITEMS: { id: string; text: string; kind: Kind; why: string }[] = [
  { id: "bread", text: "Something to eat when you are hungry", kind: "nn", why: "Hunger is natural, and plain food meets it. On Epicurus's view a banquet adds variety, not more happiness." },
  { id: "shelter", text: "A dry, warm place to sleep", kind: "nn", why: "Shelter is a basic natural need, and it has a clear point at which it is met." },
  { id: "friends", text: "A few close friends", kind: "nn", why: "Epicureans prized friendship as the biggest source of security and joy." },
  { id: "feast", text: "A gourmet tasting menu", kind: "nu", why: "Natural, because it is still food, but unnecessary: it varies the pleasure of eating without adding to it. Epicurus would allow some." },
  { id: "wine", text: "Fine wine instead of water", kind: "nu", why: "Thirst is natural; the luxury version is a variation, not a need." },
  { id: "fame", text: "Being famous", kind: "empty", why: "There is no amount of fame that is enough, so the desire cannot be satisfied, only fed." },
  { id: "rich", text: "Ever more money, beyond what you need", kind: "empty", why: "Vast wealth has no natural limit, and Epicurus held that endless wants bring anxiety, not calm." },
  { id: "power", text: "Power over other people", kind: "empty", why: "Like fame, it has no natural stopping point. Epicureans also kept out of politics." },
];

const W = 600;
const H = 150;

export function DesireSorter() {
  const [answers, setAnswers] = useState<Record<string, Kind>>({});
  const done = Object.keys(answers).length;
  const right = ITEMS.filter((it) => answers[it.id] === it.kind).length;
  const counts = KINDS.map((k) => ITEMS.filter((it) => answers[it.id] === k.id).length);
  const colW = W / 3;

  return (
    <Frame
      title="Try it: sort the desires as Epicurus would"
      caption="A thinking exercise based on Epicurus's three kinds of desire (Letter to Menoeceus 127). Where a desire belongs can depend on how much you want it and why; the board shows your own sorting."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Your board: ${KINDS.map((k, i) => `${counts[i]} desires sorted as ${k.label.toLowerCase()}`).join(", ")}.`}>
        {KINDS.map((k, i) => (
          <g key={k.id}>
            <rect x={i * colW + 6} y={4} width={colW - 12} height={H - 8} rx={10} fill="none" stroke={k.colour} strokeWidth={2} />
            <text x={i * colW + colW / 2} y={24} textAnchor="middle" fontSize="13" fontWeight="600" fill="currentColor">
              {k.label}
            </text>
            {ITEMS.filter((it) => answers[it.id] === k.id).map((it, j) => (
              <circle
                key={it.id}
                cx={i * colW + 30 + (j % 6) * 28}
                cy={60 + Math.floor(j / 6) * 28}
                r={10}
                fill={answers[it.id] === it.kind ? k.colour : "none"}
                stroke={answers[it.id] === it.kind ? k.colour : C.soft}
                strokeDasharray={answers[it.id] === it.kind ? undefined : "3 3"}
              />
            ))}
            <foreignObject x={i * colW + 12} y={96} width={colW - 24} height={48}>
              <p style={{ fontSize: 11, lineHeight: 1.3, margin: 0, textAlign: "center", opacity: 0.75 }}>{k.note}</p>
            </foreignObject>
          </g>
        ))}
      </svg>
      <ol className="mt-3 space-y-3">
        {ITEMS.map((it, n) => {
          const a = answers[it.id];
          const target = KINDS.find((k) => k.id === it.kind)!;
          return (
            <li key={it.id} className="rounded-lg border border-line p-3 text-sm">
              <p>
                <span className="text-muted">{n + 1}.</span> {it.text}
              </p>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Sort: ${it.text}`}>
                {KINDS.map((k) => (
                  <Pill key={k.id} active={a === k.id} onClick={() => setAnswers({ ...answers, [it.id]: k.id })}>
                    {k.short}
                  </Pill>
                ))}
              </div>
              {a && (
                <p className="mt-2" aria-live="polite">
                  <strong style={{ color: a === it.kind ? C.good : C.bad }}>{a === it.kind ? "Epicurus agrees." : `Epicurus: ${target.label.toLowerCase()}.`}</strong> {it.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>{done < ITEMS.length ? `${done} of ${ITEMS.length} sorted. Filled dots match Epicurus; dashed ones do not.` : `${right} of ${ITEMS.length} matched Epicurus. Notice that the necessary desires are the cheap ones.`}</p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setAnswers({})}>
          Start again
        </button>
      </div>
    </Frame>
  );
}
