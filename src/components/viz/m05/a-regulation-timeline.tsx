"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Fam = "select" | "modify" | "attend" | "change" | "response";

const FAMILIES: { id: Fam; name: string; short: string; stage: string; x: number }[] = [
  { id: "select", name: "Situation selection", short: "Select", stage: "Situation", x: 70 },
  { id: "modify", name: "Situation modification", short: "Modify", stage: "Situation", x: 190 },
  { id: "attend", name: "Attentional deployment", short: "Attention", stage: "Attention", x: 320 },
  { id: "change", name: "Cognitive change", short: "Meaning", stage: "Appraisal", x: 445 },
  { id: "response", name: "Response modulation", short: "Response", stage: "Response", x: 570 },
];

const CARDS: { text: string; fam: Fam; why: string }[] = [
  { text: "Ask to present on a different day, or skip it", fam: "select", why: "Choosing whether to enter the situation at all is situation selection." },
  { text: "Ask a friend to sit in the front row", fam: "modify", why: "You are still going, but you change the situation itself: situation modification." },
  { text: "Look at the friendliest faces in the audience", fam: "attend", why: "Changing where you look is attentional deployment." },
  { text: "While waiting, think about your weekend plans", fam: "attend", why: "Distraction moves attention elsewhere: attentional deployment." },
  { text: "Keep replaying everything that could go wrong", fam: "attend", why: "Rumination is also attentional deployment, aimed the wrong way." },
  { text: "Tell yourself: this is practice, not a verdict", fam: "change", why: "Changing what the situation means is cognitive change, here reappraisal." },
  { text: "Slow your breathing once your heart is racing", fam: "response", why: "Acting on a response that has already started is response modulation." },
  { text: "Hide your shaking hands behind the lectern", fam: "response", why: "Hiding the expression of a feeling is response modulation, specifically suppression." },
];

const W = 640;
const H = 170;
const LINE_Y = 70;

export function RegulationTimeline() {
  const [placed, setPlaced] = useState<Record<number, Fam>>({});
  const [sel, setSel] = useState<number>(0);
  const [checked, setChecked] = useState(false);
  const done = CARDS.every((_, i) => placed[i]);
  const right = CARDS.filter((c, i) => placed[i] === c.fam).length;
  const selFam = checked ? CARDS[sel].fam : placed[sel];

  function place(f: Fam) {
    const next = { ...placed, [sel]: f };
    setPlaced(next);
    setChecked(false);
    const nxt = CARDS.findIndex((_, i) => !next[i]);
    if (nxt !== -1) setSel(nxt);
  }

  const label = `Timeline of an emotion: situation, attention, appraisal, response, with five families of regulation strategies. ${
    Object.keys(placed).length
  } of ${CARDS.length} strategies placed.${checked ? ` ${right} placed correctly.` : ""}`;

  return (
    <Frame
      title="Try it: where on the timeline does each strategy act?"
      caption="The process model of emotion regulation (Gross), drawn as a timeline. The first four families act before the emotion has fully formed (antecedent-focused); the last acts on a response already under way (response-focused). Pick a strategy, then pick the family it belongs to."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
        <line x1={20} x2={W - 20} y1={LINE_Y} y2={LINE_Y} stroke={C.soft} strokeWidth="2" />
        <polygon points={`${W - 14},${LINE_Y} ${W - 24},${LINE_Y - 6} ${W - 24},${LINE_Y + 6}`} fill={C.soft} />
        {["Situation", "Attention", "Appraisal", "Response"].map((s, i) => {
          const x = [130, 320, 445, 570][i];
          return (
            <text key={s} x={x} y={LINE_Y - 34} textAnchor="middle" fontSize="13" fontWeight={600} fill="currentColor">
              {s}
            </text>
          );
        })}
        {FAMILIES.map((f) => {
          const on = selFam === f.id;
          const n = CARDS.filter((_, i) => placed[i] === f.id).length;
          return (
            <g key={f.id}>
              <circle cx={f.x} cy={LINE_Y} r={on ? 13 : 9} fill={on ? (checked ? C.good : C.b) : "var(--background, white)"} stroke={on ? (checked ? C.good : C.b) : C.soft} strokeWidth="2" />
              <text x={f.x} y={LINE_Y + 30} textAnchor="middle" fontSize="12" fill="currentColor">
                {f.short}
              </text>
              <text x={f.x} y={LINE_Y + 46} textAnchor="middle" fontSize="11" fill={C.soft}>
                {n ? `${n} placed` : ""}
              </text>
            </g>
          );
        })}
        <path d={`M40,${H - 22} L505,${H - 22}`} stroke={C.a} strokeWidth="3" />
        <text x={272} y={H - 6} textAnchor="middle" fontSize="11" fill={C.a}>
          antecedent-focused: before the emotion fully forms
        </text>
        <path d={`M530,${H - 22} L615,${H - 22}`} stroke={C.bad} strokeWidth="3" />
        <text x={572} y={H - 6} textAnchor="middle" fontSize="11" fill={C.bad}>
          response-focused
        </text>
      </svg>

      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold">Strategies for a nervous presentation</p>
          <ul className="mt-2 space-y-1">
            {CARDS.map((c, i) => {
              const ok = placed[i] === c.fam;
              return (
                <li key={i}>
                  <button
                    type="button"
                    aria-pressed={sel === i}
                    onClick={() => setSel(i)}
                    className={`w-full rounded-lg border px-3 py-1.5 text-left text-sm ${sel === i ? "border-foreground" : "border-line"}`}
                  >
                    {c.text}
                    {placed[i] && (
                      <span className="ml-2 text-xs" style={{ color: checked ? (ok ? C.good : C.bad) : C.soft }}>
                        ({FAMILIES.find((f) => f.id === placed[i])?.short}
                        {checked ? (ok ? ", right" : ", not quite") : ""})
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Which family is &ldquo;{CARDS[sel].text}&rdquo;?</p>
          <div className="mt-2 flex flex-col gap-1">
            {FAMILIES.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={placed[sel] === f.id}
                onClick={() => place(f.id)}
                className={`rounded-lg border px-3 py-1.5 text-left text-sm ${placed[sel] === f.id ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
              >
                {f.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={!done}
            onClick={() => setChecked(true)}
            className="mt-3 rounded-full border border-foreground px-3 py-1 text-sm disabled:opacity-40"
          >
            Check all
          </button>
          {checked && (
            <p className="mt-2 text-sm" aria-live="polite">
              {right} of {CARDS.length} right. {placed[sel] === CARDS[sel].fam ? "" : "For the highlighted strategy: "}
              {CARDS[sel].why}
            </p>
          )}
        </div>
      </div>
    </Frame>
  );
}
