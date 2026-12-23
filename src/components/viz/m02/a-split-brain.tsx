"use client";

import { useEffect, useRef, useState } from "react";
import { C, Frame, Pill } from "../shared";

type Field = "left" | "right";
type Brain = "split" | "intact";
type Say = "word" | "nothing";
type Hand = "picks" | "chance";

const WORDS = ["KEY", "SPOON", "CUP", "BALL"];
const W = 640;
const H = 250;

function predict(field: Field, brain: Brain): { say: Say; hand: Hand; why: string } {
  if (brain === "intact") {
    return {
      say: "word",
      hand: "picks",
      why: "With the corpus callosum intact, whatever one hemisphere sees is shared with the other within moments. The left hemisphere can name the word, and the right hemisphere can guide the left hand to the object.",
    };
  }
  if (field === "right") {
    return {
      say: "word",
      hand: "chance",
      why: "The right visual field goes to the left hemisphere, which in most people handles speech, so the patient names the word. The left hand is controlled by the right hemisphere, which never saw it, so the left hand can do no better than guess.",
    };
  }
  return {
    say: "nothing",
    hand: "picks",
    why: "The left visual field goes to the right hemisphere. With the corpus callosum cut, the speaking left hemisphere never receives the word, so the patient cannot name it. But the right hemisphere controls the left hand, and the left hand picks out the matching object.",
  };
}

export function SplitBrainDemo() {
  const [brain, setBrain] = useState<Brain>("split");
  const [field, setField] = useState<Field>("left");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<"ready" | "flash" | "ask" | "reveal">("ready");
  const [guessSay, setGuessSay] = useState<Say | null>(null);
  const [guessHand, setGuessHand] = useState<Hand | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const word = WORDS[wordIndex];
  const truth = predict(field, brain);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function flash() {
    setGuessSay(null);
    setGuessHand(null);
    setPhase("flash");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("ask"), 180);
  }

  function reset() {
    setPhase("ready");
    setGuessSay(null);
    setGuessHand(null);
  }

  const seesLeft = field === "right" || (brain === "intact" && phase !== "ready");
  const seesRight = field === "left" || (brain === "intact" && phase !== "ready");
  const lit = phase !== "ready";

  return (
    <Frame
      title="Try it: a split-brain experiment"
      caption="A simplified simulation of the classic procedure, assuming a patient whose speech is handled by the left hemisphere, as in most people. Real split-brain patients were few, and how to interpret some findings is still debated."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Patient:</span>
        <Pill active={brain === "split"} onClick={() => { setBrain("split"); reset(); }}>
          Corpus callosum cut
        </Pill>
        <Pill active={brain === "intact"} onClick={() => { setBrain("intact"); reset(); }}>
          Intact brain
        </Pill>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Flash the word to the:</span>
        <Pill active={field === "left"} onClick={() => { setField("left"); reset(); }}>
          Left visual field
        </Pill>
        <Pill active={field === "right"} onClick={() => { setField("right"); reset(); }}>
          Right visual field
        </Pill>
        <button type="button" className="ml-2 rounded-full border border-line px-3 py-1 hover:border-foreground/40" onClick={() => { setWordIndex((i) => (i + 1) % WORDS.length); flash(); }}>
          Flash a word
        </button>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${brain === "split" ? "Split-brain patient" : "Person with an intact brain"} looking at a central dot. The word is flashed to the ${field} visual field, which goes to the ${field === "left" ? "right" : "left"} hemisphere.${phase === "reveal" ? ` Outcome: ${truth.say === "word" ? "names the word" : "cannot name the word"}; left hand ${truth.hand === "picks" ? "picks the matching object" : "only guesses"}.` : ""}`}
      >
        {/* screen */}
        <rect x="120" y="10" width="400" height="80" rx="6" fill="none" stroke={C.soft} />
        <line x1="320" x2="320" y1="10" y2="90" stroke={C.grid} strokeDasharray="3 4" />
        <circle cx="320" cy="50" r="4" fill="currentColor" />
        <text x="220" y="104" textAnchor="middle" fontSize="10" fill={C.soft}>
          left visual field
        </text>
        <text x="420" y="104" textAnchor="middle" fontSize="10" fill={C.soft}>
          right visual field
        </text>
        {phase === "flash" && (
          <text x={field === "left" ? 220 : 420} y="58" textAnchor="middle" fontSize="24" fontWeight="700" fill="currentColor">
            {word}
          </text>
        )}
        {/* brain from above: left hemisphere on the left */}
        <g transform="translate(320 175)">
          <path d="M-6 -60 C -60 -62, -95 -30, -95 5 C -95 45, -55 62, -6 60 Z" fill={seesLeft && lit ? C.a : C.grid} opacity={seesLeft && lit ? 0.7 : 1} stroke="currentColor" strokeOpacity="0.4" />
          <path d="M6 -60 C 60 -62, 95 -30, 95 5 C 95 45, 55 62, 6 60 Z" fill={seesRight && lit ? C.b : C.grid} opacity={seesRight && lit ? 0.7 : 1} stroke="currentColor" strokeOpacity="0.4" />
          {brain === "intact" ? (
            <rect x="-8" y="-14" width="16" height="28" rx="4" fill="currentColor" opacity="0.5" />
          ) : (
            <g stroke={C.bad} strokeWidth="2.5">
              <line x1="-7" y1="-12" x2="7" y2="12" />
              <line x1="7" y1="-12" x2="-7" y2="12" />
            </g>
          )}
          <text x="-50" y="5" textAnchor="middle" fontSize="11" fill="currentColor">
            left
          </text>
          <text x="-50" y="20" textAnchor="middle" fontSize="9" fill={C.soft}>
            speech
          </text>
          <text x="50" y="5" textAnchor="middle" fontSize="11" fill="currentColor">
            right
          </text>
          <text x="50" y="20" textAnchor="middle" fontSize="9" fill={C.soft}>
            moves left hand
          </text>
          <text x="0" y="-66" textAnchor="middle" fontSize="9" fill={C.soft}>
            corpus callosum {brain === "split" ? "(cut)" : ""}
          </text>
        </g>
        <text x="20" y="175" fontSize="10" fill={C.soft}>
          seen from above,
        </text>
        <text x="20" y="189" fontSize="10" fill={C.soft}>
          front at top
        </text>
      </svg>

      {phase === "ready" && <p className="mt-2 text-sm text-muted">Choose a patient and a side, then flash a word. It appears for a fraction of a second.</p>}
      {phase === "flash" && <p className="mt-2 text-sm text-muted">Watch the dot...</p>}
      {(phase === "ask" || phase === "reveal") && (
        <div className="mt-2 space-y-3 text-sm">
          <div>
            <p>Predict: what does the patient say when asked what they saw?</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <Pill active={guessSay === "word"} onClick={() => setGuessSay("word")}>
                Names the word
              </Pill>
              <Pill active={guessSay === "nothing"} onClick={() => setGuessSay("nothing")}>
                Cannot name it
              </Pill>
            </div>
          </div>
          <div>
            <p>Predict: can the left hand pick out the matching object from a set?</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <Pill active={guessHand === "picks"} onClick={() => setGuessHand("picks")}>
                Picks the right object
              </Pill>
              <Pill active={guessHand === "chance"} onClick={() => setGuessHand("chance")}>
                Can only guess
              </Pill>
            </div>
          </div>
          {phase === "ask" && (
            <button type="button" disabled={!guessSay || !guessHand} className="rounded-full border border-line px-3 py-1 hover:border-foreground/40 disabled:opacity-50" onClick={() => setPhase("reveal")}>
              Reveal
            </button>
          )}
          {phase === "reveal" && (
            <div aria-live="polite">
              <p>
                <strong style={{ color: guessSay === truth.say ? C.good : C.bad }}>Speech: {truth.say === "word" ? `says "${word.toLowerCase()}"` : "cannot name it"}.</strong>{" "}
                <strong style={{ color: guessHand === truth.hand ? C.good : C.bad }}>Left hand: {truth.hand === "picks" ? "picks the matching object" : "can only guess"}.</strong>
              </p>
              <p className="mt-1">{truth.why}</p>
            </div>
          )}
        </div>
      )}
    </Frame>
  );
}
