"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Who = "kierkegaard" | "nietzsche" | "camus" | "sartre" | "beauvoir" | "frankl" | "yalom";

const PEOPLE: { id: Who; name: string; life?: [number, number]; colour: string }[] = [
  { id: "kierkegaard", name: "Kierkegaard", life: [1813, 1855], colour: "#7c3aed" },
  { id: "nietzsche", name: "Nietzsche", life: [1844, 1900], colour: C.bad },
  { id: "sartre", name: "Sartre", life: [1905, 1980], colour: C.a },
  { id: "beauvoir", name: "Beauvoir", life: [1908, 1986], colour: C.good },
  { id: "camus", name: "Camus", life: [1913, 1960], colour: C.b },
  { id: "frankl", name: "Frankl", colour: "#0891b2" },
  { id: "yalom", name: "Yalom", colour: "#be185d" },
];

const WORKS: { who: Who; year: number; title: string; idea: string }[] = [
  { who: "kierkegaard", year: 1843, title: "Fear and Trembling", idea: "Some commitments, like Abraham's faith, cannot be reached by argument alone: they need a leap." },
  { who: "kierkegaard", year: 1844, title: "The Concept of Anxiety", idea: "Anxiety is the dizziness of freedom: vertigo at seeing what you could do, with nothing forcing you." },
  { who: "kierkegaard", year: 1849, title: "The Sickness unto Death", idea: "Despair is failing to be oneself: refusing to be the self you are, or trying to be one you invent." },
  { who: "nietzsche", year: 1882, title: "The Gay Science", idea: "\"God is dead\": belief in a cosmic source of meaning has collapsed. Section 341 offers the eternal recurrence test." },
  { who: "nietzsche", year: 1887, title: "On the Genealogy of Morality", idea: "Moral ideas have origins in history and power that we have forgotten." },
  { who: "nietzsche", year: 1888, title: "Twilight of the Idols", idea: "\"That which does not kill me, makes me stronger\": a rhetorical maxim, later tested by psychologists." },
  { who: "camus", year: 1942, title: "The Myth of Sisyphus", idea: "The absurd: our hunger for meaning meets a silent world. The answer is revolt, not suicide or false hope." },
  { who: "sartre", year: 1943, title: "Being and Nothingness", idea: "Bad faith: deceiving yourself about your own freedom, like the waiter playing at being a waiter." },
  { who: "sartre", year: 1944, title: "No Exit (play)", idea: "\"Hell is other people\": a dramatic version of the look, being seen as an object by others." },
  { who: "sartre", year: 1946, title: "Existentialism Is a Humanism", idea: "Existence precedes essence: no design gives us a purpose in advance; we make ourselves by choosing. (Lecture given around the end of 1945.)" },
  { who: "frankl", year: 1946, title: "Man's Search for Meaning", idea: "A will to meaning: people can find meaning in work, love, and the stance they take towards unavoidable suffering." },
  { who: "beauvoir", year: 1947, title: "The Ethics of Ambiguity", idea: "We are free and also embodied in a situation. Willing your own freedom means willing others' freedom too." },
  { who: "beauvoir", year: 1949, title: "The Second Sex", idea: "\"One is not born, but rather becomes, a woman\": social situation shapes who we become." },
  { who: "camus", year: 1951, title: "The Rebel", idea: "Revolt against injustice implies solidarity with others." },
  { who: "yalom", year: 1980, title: "Existential Psychotherapy", idea: "Four ultimate concerns: death, freedom, isolation and meaninglessness." },
];

const Y0 = 1805;
const Y1 = 1990;
const W = 680;
const ROW = 30;
const PAD = { l: 90, r: 14, t: 10, b: 30 };
const H = PAD.t + PEOPLE.length * ROW + PAD.b;

export function ExistTimeline({ focus }: { focus?: Who[] }) {
  const firstFocus = focus && focus.length ? WORKS.findIndex((w) => focus.includes(w.who)) : 0;
  const [sel, setSel] = useState(Math.max(0, firstFocus));
  const [showAll, setShowAll] = useState(false);
  const filtered = !showAll && focus && focus.length;
  const x = (yr: number) => PAD.l + ((yr - Y0) / (Y1 - Y0)) * (W - PAD.l - PAD.r);
  const row = (id: Who) => PAD.t + PEOPLE.findIndex((p) => p.id === id) * ROW + ROW / 2;
  const w = WORKS[sel];
  const person = PEOPLE.find((p) => p.id === w.who)!;
  const dim = (id: Who) => (focus && focus.length && !focus.includes(id) ? 0.35 : 1);

  return (
    <Frame
      title="The existentialists and their neighbours: one idea per work"
      caption="Bars show lifespans where the course sources give them; dots mark the works discussed in this module (publication years). Frankl and Yalom were therapists who took these themes into the clinic. Camus rejected the existentialist label."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Timeline of works from 1843 to 1980. Selected: ${person.name}, ${w.title}, ${w.year}.`}>
        {[1825, 1850, 1875, 1900, 1925, 1950, 1975].map((yr) => (
          <g key={yr}>
            <line x1={x(yr)} x2={x(yr)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
            <text x={x(yr)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
              {yr}
            </text>
          </g>
        ))}
        {PEOPLE.map((p) => (
          <g key={p.id} opacity={dim(p.id)}>
            <text x={PAD.l - 8} y={row(p.id) + 4} textAnchor="end" fontSize="12" fill="currentColor">
              {p.name}
            </text>
            {p.life && <rect x={x(p.life[0])} y={row(p.id) - 4} width={x(p.life[1]) - x(p.life[0])} height={8} rx={4} fill={p.colour} opacity={0.3} />}
          </g>
        ))}
        {WORKS.map((wk, i) => {
          const p = PEOPLE.find((q) => q.id === wk.who)!;
          return (
            <circle
              key={wk.title}
              cx={x(wk.year)}
              cy={row(wk.who)}
              r={i === sel ? 8 : 5.5}
              fill={p.colour}
              stroke={i === sel ? "currentColor" : "none"}
              strokeWidth={2}
              opacity={dim(wk.who)}
              style={{ cursor: "pointer" }}
              onClick={() => setSel(i)}
            />
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        {WORKS.map((wk, i) =>
          !filtered || focus!.includes(wk.who) ? (
            <Pill key={wk.title} active={i === sel} onClick={() => setSel(i)}>
              {wk.year}: {wk.title}
            </Pill>
          ) : null,
        )}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">
        <strong style={{ color: person.colour }}>{person.name}</strong>
        {person.life ? ` (${person.life[0]}-${person.life[1]})` : ""}, <em>{w.title}</em>, {w.year}. {w.idea}
      </p>
      {focus && focus.length ? (
        <button type="button" className="mt-1 text-sm text-accent underline underline-offset-2" onClick={() => setShowAll((v) => !v)}>
          {showAll ? "Show only this lesson's thinkers" : "Show buttons for every work"}
        </button>
      ) : null}
    </Frame>
  );
}
