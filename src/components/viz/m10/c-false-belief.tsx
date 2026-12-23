"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Side = "left" | "right";
type Scene = {
  text: string;
  choc: Side;
  maxi: boolean;
  mother: boolean;
  belief?: Side;
};

// A simplified retelling of the Maxi story (Wimmer and Perner 1983). Positions
// "left" and "right" stand in for the two places in the story.
const SCENES: Scene[] = [
  { text: "Maxi puts his chocolate in the left cupboard.", choc: "left", maxi: true, mother: false },
  { text: "Maxi goes out to play. He cannot see the kitchen.", choc: "left", maxi: false, mother: false },
  { text: "While he is away, his mother moves the chocolate to the right cupboard.", choc: "right", maxi: false, mother: true },
  { text: "Maxi comes back, hungry. Where will he look for his chocolate first?", choc: "right", maxi: true, mother: false },
];

const W = 520;
const H = 230;
const CUP: Record<Side, number> = { left: 290, right: 400 };

function Person({ x, label, colour }: { x: number; label: string; colour: string }) {
  return (
    <g>
      <circle cx={x} cy={92} r={14} fill="none" stroke={colour} strokeWidth="2.5" />
      <line x1={x} x2={x} y1={106} y2={160} stroke={colour} strokeWidth="2.5" />
      <line x1={x - 18} x2={x + 18} y1={124} y2={124} stroke={colour} strokeWidth="2.5" />
      <line x1={x} x2={x - 14} y1={160} y2={196} stroke={colour} strokeWidth="2.5" />
      <line x1={x} x2={x + 14} y1={160} y2={196} stroke={colour} strokeWidth="2.5" />
      <text x={x} y={216} textAnchor="middle" fontSize="12" fill="currentColor">
        {label}
      </text>
    </g>
  );
}

function Chocolate({ x, y, ghost }: { x: number; y: number; ghost?: boolean }) {
  return (
    <rect
      x={x - 16}
      y={y - 8}
      width={32}
      height={16}
      rx={2}
      fill={ghost ? "none" : C.b}
      stroke={C.b}
      strokeWidth="2"
      strokeDasharray={ghost ? "4 3" : undefined}
    />
  );
}

export function FalseBeliefStepper() {
  const [step, setStep] = useState(0);
  const [guess, setGuess] = useState<Side | null>(null);
  const s = SCENES[step];
  const last = step === SCENES.length - 1;
  const showBelief = last && guess !== null;

  const aria = showBelief
    ? `Maxi is back. The chocolate is really in the right cupboard, but Maxi's belief, shown in a thought bubble, is that it is in the left cupboard. You answered ${guess}.`
    : `Scene ${step + 1} of ${SCENES.length}: ${s.text} The chocolate is in the ${s.choc} cupboard. Maxi is ${s.maxi ? "in the room" : "away"}.`;

  return (
    <Frame
      title="Step through it: the Maxi false-belief task"
      caption="A simplified retelling of the story used by Wimmer and Perner (1983). The age pattern shown at the end is the general finding described in the research brief, not a figure from one study."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={aria}>
        <line x1={10} x2={W - 10} y1={200} y2={200} stroke={C.grid} strokeWidth="2" />
        {(["left", "right"] as Side[]).map((side) => (
          <g key={side}>
            <rect x={CUP[side] - 40} y={100} width={80} height={100} rx={4} fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" />
            <line x1={CUP[side]} x2={CUP[side]} y1={100} y2={200} stroke={C.grid} strokeWidth="2" />
            <text x={CUP[side]} y={92} textAnchor="middle" fontSize="12" fill={C.soft}>
              {side} cupboard
            </text>
          </g>
        ))}
        <Chocolate x={CUP[s.choc]} y={150} />
        {s.maxi ? <Person x={70} label="Maxi" colour={C.a} /> : (
          <text x={70} y={150} textAnchor="middle" fontSize="12" fill={C.soft}>
            (Maxi is outside)
          </text>
        )}
        {s.mother && <Person x={180} label="Mother" colour={C.soft} />}
        {showBelief && (
          <g>
            <circle cx={96} cy={70} r={3} fill="none" stroke={C.a} strokeWidth="1.5" />
            <circle cx={108} cy={56} r={5} fill="none" stroke={C.a} strokeWidth="1.5" />
            <rect x={116} y={8} width={150} height={52} rx={18} fill="none" stroke={C.a} strokeWidth="2" />
            <text x={158} y={30} fontSize="11" fill="currentColor">
              Maxi thinks:
            </text>
            <text x={158} y={46} fontSize="11" fill="currentColor">
              it is on the left
            </text>
            <Chocolate x={134} y={38} ghost />
          </g>
        )}
      </svg>

      <p className="mt-2 text-sm" aria-live="polite">
        <span className="font-semibold">
          Scene {step + 1} of {SCENES.length}.
        </span>{" "}
        {s.text}
      </p>

      {last && (
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {(["left", "right"] as Side[]).map((side) => (
            <button
              key={side}
              type="button"
              aria-pressed={guess === side}
              onClick={() => setGuess(side)}
              className={`rounded-md border px-3 py-1 ${guess === side ? "border-foreground bg-foreground text-background" : "border-line"}`}
            >
              He will look in the {side} cupboard
            </button>
          ))}
        </div>
      )}

      {showBelief && (
        <div className="mt-3 rounded-md border border-line p-3 text-sm">
          <p>
            {guess === "left" ? (
              <strong style={{ color: C.good }}>Right.</strong>
            ) : (
              <strong style={{ color: C.bad }}>That is where the chocolate is, not where Maxi thinks it is.</strong>
            )}{" "}
            Maxi did not see the move, so he still believes the chocolate is in the left cupboard. He acts on his belief, even though it is false.
          </p>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-line p-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Children about 3 years old</dt>
              <dd className="mt-1">Tend to say the right cupboard: where the chocolate really is. They answer from what they know, not from what Maxi knows.</dd>
            </div>
            <div className="rounded-md border border-line p-2">
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Children about 4 to 5 and older</dt>
              <dd className="mt-1">Tend to say the left cupboard: where Maxi believes it is. They understand that a belief can be false.</dd>
            </div>
          </dl>
        </div>
      )}

      <div className="mt-3 flex gap-3 text-sm">
        <button
          type="button"
          className="rounded-md border border-line px-3 py-1 disabled:opacity-40"
          disabled={step === 0}
          onClick={() => {
            setStep((n) => Math.max(0, n - 1));
            setGuess(null);
          }}
        >
          Back
        </button>
        <button
          type="button"
          className="rounded-md border border-line px-3 py-1 disabled:opacity-40"
          disabled={last}
          onClick={() => setStep((n) => Math.min(SCENES.length - 1, n + 1))}
        >
          Next scene
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setStep(0);
            setGuess(null);
          }}
        >
          Start again
        </button>
      </div>
    </Frame>
  );
}
