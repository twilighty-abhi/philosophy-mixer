"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// The four conditional patterns shown as possible worlds. "If P then Q" rules out
// the one world where P is true and Q false. The second premise rules out more.
// The pattern is valid if the conclusion holds in every world left standing.
type World = { p: boolean; q: boolean };
const WORLDS: World[] = [
  { p: true, q: true },
  { p: true, q: false },
  { p: false, q: true },
  { p: false, q: false },
];

type Pattern = {
  key: string;
  label: string;
  second: (w: World) => boolean;
  secondText: (e: Example) => string;
  conclusion: (w: World) => boolean;
  conclusionText: (e: Example) => string;
  valid: boolean;
};

type Example = { key: string; label: string; P: string; Q: string; notP: string; notQ: string; other: string };

const EXAMPLES: Example[] = [
  { key: "rain", label: "Rain and the street", P: "it rained", Q: "the street is wet", notP: "it did not rain", notQ: "the street is dry", other: "A street cleaner went past." },
  { key: "alarm", label: "The alarm and the door", P: "the alarm sounds", Q: "the door is open", notP: "the alarm does not sound", notQ: "the door is closed", other: "Someone propped the door open on a quiet day." },
];

const PATTERNS: Pattern[] = [
  { key: "mp", label: "Modus ponens", second: (w) => w.p, secondText: (e) => cap(e.P), conclusion: (w) => w.q, conclusionText: (e) => e.Q, valid: true },
  { key: "mt", label: "Modus tollens", second: (w) => !w.q, secondText: (e) => cap(e.notQ), conclusion: (w) => !w.p, conclusionText: (e) => e.notP, valid: true },
  { key: "ac", label: "Affirming the consequent", second: (w) => w.q, secondText: (e) => cap(e.Q), conclusion: (w) => w.p, conclusionText: (e) => e.P, valid: false },
  { key: "da", label: "Denying the antecedent", second: (w) => !w.p, secondText: (e) => cap(e.notP), conclusion: (w) => !w.q, conclusionText: (e) => e.notQ, valid: false },
];

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function ConditionalGrid() {
  const [pi, setPi] = useState(0);
  const [ei, setEi] = useState(0);
  const [guess, setGuess] = useState<boolean | null>(null);
  const pat = PATTERNS[pi];
  const ex = EXAMPLES[ei];
  const revealed = guess !== null;

  const W = 640;
  const H = 300;
  const cw = 280;
  const ch = 110;
  const ox = (W - 2 * cw - 20) / 2;
  const oy = 40;

  const left = WORLDS.filter((w) => !(w.p && !w.q) && pat.second(w));
  const counter = left.find((w) => !pat.conclusion(w));

  return (
    <Frame
      title="Four patterns, four possible worlds"
      caption="Each box is one way the world could be. The rule rules out one box; the second premise rules out more. A pattern is valid only if the conclusion is true in every box left standing. Guess first, then look."
    >
      <div className="flex flex-wrap gap-2">
        {PATTERNS.map((p, i) => (
          <Pill
            key={p.key}
            active={pi === i}
            onClick={() => {
              setPi(i);
              setGuess(null);
            }}
          >
            {p.label}
          </Pill>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {EXAMPLES.map((e, i) => (
          <Pill key={e.key} active={ei === i} onClick={() => setEi(i)}>
            {e.label}
          </Pill>
        ))}
      </div>
      <ol className="mt-3 space-y-0.5 text-sm">
        <li>1. If {ex.P}, then {ex.Q}.</li>
        <li>2. {pat.secondText(ex)}.</li>
        <li className="font-medium">So: {pat.conclusionText(ex)}.</li>
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Does the conclusion have to be true?</span>
        <button type="button" onClick={() => setGuess(true)} className="rounded-lg border border-line px-3 py-1 hover:border-foreground/40">
          Yes, valid
        </button>
        <button type="button" onClick={() => setGuess(false)} className="rounded-lg border border-line px-3 py-1 hover:border-foreground/40">
          No, invalid
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={
          revealed
            ? `${pat.label}: ${left.length} world${left.length === 1 ? "" : "s"} left after both premises. ${pat.valid ? "The conclusion holds in all of them, so the pattern is valid." : "In one of them the conclusion is false, so the pattern is invalid."}`
            : `${pat.label}: four possible worlds, not yet revealed.`
        }
      >
        <text x={ox + cw / 2} y={24} textAnchor="middle" fontSize="13" fill={C.soft}>
          {cap(ex.Q)}
        </text>
        <text x={ox + cw + 20 + cw / 2} y={24} textAnchor="middle" fontSize="13" fill={C.soft}>
          {cap(ex.notQ)}
        </text>
        {WORLDS.map((w, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = ox + col * (cw + 20);
          const y = oy + row * (ch + 20);
          const breaksRule = w.p && !w.q;
          const ruledOut = !breaksRule && !pat.second(w);
          const standing = !breaksRule && !ruledOut;
          const isCounter = standing && !pat.conclusion(w);
          let stroke: string = C.grid;
          let note = "";
          if (revealed) {
            if (breaksRule) {
              stroke = C.bad;
              note = "Ruled out by premise 1";
            } else if (ruledOut) {
              note = "Ruled out by premise 2";
            } else if (isCounter) {
              stroke = C.bad;
              note = "Left standing: conclusion FALSE";
            } else {
              stroke = C.good;
              note = "Left standing: conclusion true";
            }
          }
          const faded = revealed && !standing;
          return (
            <g key={i} opacity={faded ? 0.45 : 1}>
              <rect x={x} y={y} width={cw} height={ch} rx={10} fill="none" stroke={stroke} strokeWidth={revealed && standing ? 3 : 1.5} strokeDasharray={faded ? "5 4" : undefined} />
              <text x={x + 14} y={y + 26} fontSize="13" fill="currentColor">
                {cap(w.p ? ex.P : ex.notP)}
              </text>
              <text x={x + 14} y={y + 46} fontSize="13" fill="currentColor">
                and {w.q ? ex.Q : ex.notQ}
              </text>
              {revealed && (
                <text x={x + 14} y={y + 84} fontSize="13" fontWeight={600} fill={breaksRule || isCounter ? C.bad : standing ? C.good : C.soft}>
                  {note}
                </text>
              )}
              {revealed && faded && <line x1={x + 8} y1={y + ch - 8} x2={x + cw - 8} y2={y + 8} stroke={breaksRule ? C.bad : C.soft} strokeWidth={1.5} />}
            </g>
          );
        })}
      </svg>
      {revealed && (
        <div className="mt-2 space-y-1 text-sm" aria-live="polite">
          <p>
            <strong style={{ color: guess === pat.valid ? C.good : C.bad }}>{guess === pat.valid ? "Right." : "Not this time."}</strong>{" "}
            {pat.label} is <strong>{pat.valid ? "valid" : "invalid"}</strong>.
          </p>
          {counter ? (
            <p>
              The counterexample is the box where {counter.p ? ex.P : ex.notP} and {counter.q ? ex.Q : ex.notQ}. Both premises are true there, but the conclusion is false. For instance: {ex.other}
            </p>
          ) : (
            <p>Every box left standing makes the conclusion true, so the premises leave no way out.</p>
          )}
        </div>
      )}
    </Frame>
  );
}
