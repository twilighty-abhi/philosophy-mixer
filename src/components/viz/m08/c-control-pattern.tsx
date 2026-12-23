"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// A fictional case for recognition practice. The categories follow Stark's (2007) description of coercive
// control (intimidation, isolation, monitoring, control of everyday resources and routines) and the Duluth
// Power and Control framework's grouping (isolation, economic control, intimidation).
const CATS = [
  { id: "iso", name: "Isolation" },
  { id: "mon", name: "Monitoring" },
  { id: "eco", name: "Control of money" },
  { id: "rout", name: "Control of daily routines" },
  { id: "intim", name: "Intimidation" },
] as const;
type Cat = (typeof CATS)[number]["id"];

const EVENTS: { m: number; cat: Cat; text: string; alone: string }[] = [
  { m: 1, cat: "iso", text: "Alex says they would rather Sam did not see one particular friend.", alone: "Taken alone, this could pass as ordinary jealousy, and Sam finds it a little flattering." },
  { m: 2, cat: "mon", text: "Alex asks for Sam's phone passcode, \"because couples have no secrets\".", alone: "Plenty of couples share passcodes. On its own it means little." },
  { m: 3, cat: "iso", text: "After Sam visits family for a weekend, Alex goes cold and silent for days.", alone: "People sulk. One weekend of silence is unpleasant but not, alone, a pattern." },
  { m: 4, cat: "eco", text: "Alex suggests Sam's wages go into an account that only Alex manages, \"to keep things simple\".", alone: "Couples organise money in many ways. The question is whether Sam can still reach it freely." },
  { m: 6, cat: "mon", text: "When Sam is out, Alex sends many messages asking for photos of where Sam is.", alone: "It can be read as worry or affection." },
  { m: 7, cat: "rout", text: "Alex sets rules about what Sam wears and what time Sam must be home.", alone: "Some might see a strong opinion. By now it is one more limit among several." },
  { m: 8, cat: "intim", text: "During an argument Alex punches a wall, then says Sam provoked it.", alone: "A single frightening outburst. Seen with the rest, it also signals what could happen if Sam resists the rules." },
  { m: 10, cat: "eco", text: "Sam has to ask Alex for money to buy lunch.", alone: "Sam no longer has independent access to their own income." },
  { m: 11, cat: "iso", text: "Sam has stopped seeing most friends. It just feels easier than dealing with Alex's reaction.", alone: "No single rule was ever made about this. It is the result of the pattern." },
];

const W = 640;
const H = 250;
const PAD = { l: 170, r: 16, t: 14, b: 34 };
const MONTHS = 12;

export function ControlPattern() {
  const [view, setView] = useState<"incident" | "pattern">("incident");
  const [step, setStep] = useState(0);
  const e = EVENTS[step];
  const x = (m: number) => PAD.l + ((m - 0.5) / MONTHS) * (W - PAD.l - PAD.r);
  const rowH = (H - PAD.t - PAD.b) / CATS.length;
  const y = (c: Cat) => PAD.t + CATS.findIndex((k) => k.id === c) * rowH + rowH / 2;
  const shown = view === "pattern" ? EVENTS : EVENTS.slice(0, step + 1);
  const catsUsed = new Set(shown.map((s) => s.cat)).size;

  return (
    <Frame
      title="One incident, or a pattern?"
      caption="A fictional case written for recognition practice, not data. The categories come from Stark's description of coercive control and the Duluth Power and Control framework, a teaching tool rather than a validated instrument. Real situations vary, and none of these behaviours alone settles anything."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "incident"} onClick={() => setView("incident")}>
          Incident by incident
        </Pill>
        <Pill active={view === "pattern"} onClick={() => setView("pattern")}>
          The whole year
        </Pill>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Timeline of a fictional relationship over 12 months. ${shown.length} events shown across ${catsUsed} kinds of control.`}
      >
        {CATS.map((c) => (
          <g key={c.id}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(c.id)} y2={y(c.id)} stroke={C.grid} />
            <text x={PAD.l - 10} y={y(c.id) + 4} textAnchor="end" fontSize="12" fill={C.soft}>
              {c.name}
            </text>
          </g>
        ))}
        {Array.from({ length: MONTHS }, (_, k) => (
          <text key={k} x={x(k + 1)} y={H - 12} textAnchor="middle" fontSize="11" fill={C.soft}>
            {k === 0 ? "month 1" : k + 1}
          </text>
        ))}
        {shown.map((ev, k) => {
          const current = view === "incident" && k === step;
          return (
            <circle key={k} cx={x(ev.m)} cy={y(ev.cat)} r={current ? 9 : 7} fill={current ? C.b : C.a} opacity={current || view === "pattern" ? 1 : 0.45}>
              {current && <animate attributeName="r" values="7;10;7" dur="1.4s" repeatCount="indefinite" />}
            </circle>
          );
        })}
      </svg>

      {view === "incident" ? (
        <div className="mt-2 text-sm" aria-live="polite">
          <p>
            <strong>Month {e.m}.</strong> {e.text}
          </p>
          <p className="mt-1 text-muted">{e.alone}</p>
          <div className="mt-2 flex gap-3">
            <button type="button" className="rounded border border-line px-3 py-0.5 disabled:opacity-40" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Previous
            </button>
            <button
              type="button"
              className="rounded border border-line px-3 py-0.5 disabled:opacity-40"
              disabled={step === EVENTS.length - 1}
              onClick={() => setStep(step + 1)}
            >
              Next
            </button>
            <span className="self-center text-muted">
              {step + 1} of {EVENTS.length}
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-2 text-sm" aria-live="polite">
          Seen together, nine events across five kinds of control add up to something none of them shows alone: Sam&apos;s freedom to see people, spend money and
          move around has been steadily narrowed. This is what researchers mean by a pattern over time, and why a view that looks only at single incidents can
          miss it.
        </p>
      )}
    </Frame>
  );
}
