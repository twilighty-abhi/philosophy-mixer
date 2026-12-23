"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Face = {
  id: string;
  expected: string;
  browInner: number; // positive = lowered towards the eye
  browOuter: number;
  eye: number; // vertical eye radius
  mouth: number; // positive = smile, negative = frown
  open: number; // mouth opening height, 0 = closed
  wide: number; // mouth half-width
  wrinkle?: boolean;
  desc: string;
};

// Schematic cartoon faces in the style of posed expressions. The "expected" word is the label the
// classic forced-choice studies would score as correct, not the face's true meaning.
const FACES: Face[] = [
  { id: "f1", desc: "lowered brows, narrowed eyes, pressed lips", expected: "anger", browInner: 8, browOuter: -4, eye: 3, mouth: -1, open: 0, wide: 16 },
  { id: "f2", desc: "inner brows raised, mouth turned down", expected: "sadness", browInner: -7, browOuter: 3, eye: 4, mouth: -9, open: 0, wide: 15 },
  { id: "f3", desc: "brows high, eyes wide, mouth open and round", expected: "surprise", browInner: -11, browOuter: -11, eye: 7, mouth: 0, open: 12, wide: 9 },
  { id: "f4", desc: "relaxed brows, smiling mouth", expected: "happiness", browInner: 0, browOuter: 0, eye: 3, mouth: 11, open: 0, wide: 20 },
  { id: "f5", desc: "brows raised, eyes wide, mouth stretched open", expected: "fear", browInner: -9, browOuter: -4, eye: 7, mouth: -2, open: 6, wide: 18 },
  { id: "f6", desc: "brows slightly lowered, wrinkled nose, mouth turned down", expected: "disgust", browInner: 4, browOuter: 0, eye: 3, mouth: -6, open: 0, wide: 13, wrinkle: true },
];

const SIX = ["anger", "fear", "disgust", "happiness", "sadness", "surprise"];
const FREE = [
  ...SIX,
  "concentrating",
  "determined",
  "in pain",
  "threatening",
  "confused",
  "about to sneeze",
  "tired",
  "shocked",
  "laughing",
  "hurt",
  "worried",
  "unimpressed",
];

const MODES = {
  forced: { label: "Forced choice: 6 words", words: SIX, chance: "1 in 6 (about 17%)" },
  free: { label: "Wider choice: 18 words", words: FREE, chance: "1 in 18 for an exact match, though several words could be fair answers" },
} as const;
type Mode = keyof typeof MODES;

function FaceSvg({ f, size = 150 }: { f: Face; size?: number }) {
  const brow = (cx: number, side: 1 | -1) => {
    const inner = cx + side * 12;
    const outer = cx - side * 14;
    return `M${outer},${66 + f.browOuter} L${inner},${66 + f.browInner}`;
  };
  const my = 128;
  const mouth =
    f.open > 0
      ? null
      : `M${100 - f.wide},${my} Q100,${my + f.mouth * 1.6} ${100 + f.wide},${my}`;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={`Cartoon face: ${f.desc}`}>
      <circle cx="100" cy="100" r="78" fill="transparent" stroke="currentColor" strokeWidth="3" />
      <path d={brow(72, 1)} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d={brow(128, -1)} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="72" cy="84" rx="9" ry={f.eye} fill="currentColor" />
      <ellipse cx="128" cy="84" rx="9" ry={f.eye} fill="currentColor" />
      {f.wrinkle && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M92,98 L97,104" />
          <path d="M108,98 L103,104" />
          <path d="M90,106 L96,110" />
          <path d="M110,106 L104,110" />
        </g>
      )}
      <path d="M100,92 L95,112 L104,112" fill="none" stroke={C.soft} strokeWidth="2" />
      {mouth ? (
        <path d={mouth} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <ellipse cx="100" cy={my + 4} rx={f.wide} ry={f.open} fill="transparent" stroke="currentColor" strokeWidth="4" />
      )}
    </svg>
  );
}

export function EmotionFaceLabelling() {
  const [mode, setMode] = useState<Mode>("forced");
  const [answers, setAnswers] = useState<Record<Mode, Record<string, string>>>({ forced: {}, free: {} });
  const [i, setI] = useState(0);
  const mine = answers[mode];
  const done = FACES.every((f) => mine[f.id]);
  const face = FACES[Math.min(i, FACES.length - 1)];
  const matches = (m: Mode) => FACES.filter((f) => answers[m][f.id] === f.expected).length;
  const finished = (m: Mode) => FACES.every((f) => answers[m][f.id]);

  function pick(word: string) {
    setAnswers((a) => ({ ...a, [mode]: { ...a[mode], [face.id]: word } }));
    setI((v) => Math.min(v + 1, FACES.length));
  }

  return (
    <Frame
      title="Try it: does the answer list shape the answer?"
      caption="A demonstration with cartoon faces, not real data. The 'expected' word is what the classic forced-choice studies scored as correct. Compare your match rate under the two answer lists: supplying a short list of emotion words pushes answers towards agreement."
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <Pill
            key={m}
            active={mode === m}
            onClick={() => {
              setMode(m);
              const first = FACES.findIndex((f) => !answers[m][f.id]);
              setI(first === -1 ? FACES.length : first);
            }}
          >
            {MODES[m].label}
          </Pill>
        ))}
      </div>

      {!done ? (
        <div className="mt-4 flex flex-wrap items-start gap-6">
          <div className="text-center">
            <FaceSvg f={face} />
            <p className="mt-1 text-sm text-muted">
              Face {Math.min(i, FACES.length - 1) + 1} of {FACES.length}
            </p>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm">What is this person showing? Pick the word that fits best.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {MODES[mode].words.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => pick(w)}
                  className="rounded-lg border border-line px-3 py-1 text-sm hover:border-foreground/40"
                >
                  {w}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Chance of an exact match by guessing: {MODES[mode].chance}.</p>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {FACES.map((f) => {
              const ok = mine[f.id] === f.expected;
              return (
                <div key={f.id} className="text-center text-xs">
                  <FaceSvg f={f} size={80} />
                  <p className="mt-1">
                    You: <strong>{mine[f.id]}</strong>
                  </p>
                  <p style={{ color: ok ? C.good : C.soft }}>Scored as: {f.expected}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-sm" aria-live="polite">
            With {MODES[mode].label.toLowerCase()}, {matches(mode)} of 6 of your answers match the expected word.
            {finished("forced") && finished("free")
              ? ` Forced choice: ${matches("forced")} of 6. Wider choice: ${matches("free")} of 6.`
              : ` Now switch to the other answer list and do the six faces again.`}
          </p>
          <button
            type="button"
            className="mt-2 text-sm text-accent underline underline-offset-2"
            onClick={() => {
              setAnswers((a) => ({ ...a, [mode]: {} }));
              setI(0);
            }}
          >
            Redo this list
          </button>
        </div>
      )}
    </Frame>
  );
}
