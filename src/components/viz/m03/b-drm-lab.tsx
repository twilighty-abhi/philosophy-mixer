"use client";

import { useEffect, useMemo, useState } from "react";
import { C, Frame, rng } from "../shared";

// Word lists written for this course in the style of the DRM procedure (each list is
// made of associates of one word that is never shown). They are not the published lists.
const LISTS: { lure: string; words: string[] }[] = [
  { lure: "sleep", words: ["bed", "rest", "awake", "tired", "dream", "snooze", "blanket", "doze", "nap", "yawn"] },
  { lure: "window", words: ["door", "glass", "pane", "curtain", "ledge", "sill", "frame", "view", "open", "breeze"] },
  { lure: "sweet", words: ["sour", "candy", "sugar", "bitter", "honey", "taste", "tooth", "cake", "dessert", "treat"] },
];
const NEW_WORDS = ["river", "pencil", "tiger", "violin", "carrot", "ladder"];
const STUDIED_TESTED = ["rest", "dream", "glass", "sill", "sugar", "honey"];
const MS_PER_WORD = 1300;

type Kind = "studied" | "lure" | "new";
type Answer = "sure-yes" | "think-yes" | "think-no" | "sure-no";
const ANSWERS: { key: Answer; label: string }[] = [
  { key: "sure-yes", label: "Sure it was shown" },
  { key: "think-yes", label: "Think it was shown" },
  { key: "think-no", label: "Think it was not" },
  { key: "sure-no", label: "Sure it was not" },
];

const STUDY = LISTS.flatMap((l) => l.words);

function buildTest(seed: number) {
  const items: { word: string; kind: Kind }[] = [
    ...STUDIED_TESTED.map((w) => ({ word: w, kind: "studied" as Kind })),
    ...LISTS.map((l) => ({ word: l.lure, kind: "lure" as Kind })),
    ...NEW_WORDS.map((w) => ({ word: w, kind: "new" as Kind })),
  ];
  const r = rng(seed);
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

type Phase = "intro" | "study" | "recall" | "test" | "results";

export function DrmLab() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [idx, setIdx] = useState(0);
  const [recall, setRecall] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [seed, setSeed] = useState(7);
  const test = useMemo(() => buildTest(seed), [seed]);

  useEffect(() => {
    if (phase !== "study") return;
    const t = setTimeout(() => {
      if (idx + 1 >= STUDY.length) setPhase("recall");
      else setIdx(idx + 1);
    }, MS_PER_WORD);
    return () => clearTimeout(t);
  }, [phase, idx]);

  function restart() {
    setPhase("intro");
    setIdx(0);
    setRecall("");
    setAnswers([]);
    setSeed((s) => s + 1);
  }

  const recalled = useMemo(
    () =>
      new Set(
        recall
          .toLowerCase()
          .split(/[^a-z]+/)
          .filter(Boolean),
      ),
    [recall],
  );
  const recalledStudied = STUDY.filter((w) => recalled.has(w)).length;
  const recalledLures = LISTS.map((l) => l.lure).filter((w) => recalled.has(w));

  const yesRate = (kind: Kind) => {
    const rows = test.map((t, i) => ({ ...t, a: answers[i] })).filter((t) => t.kind === kind);
    const yes = rows.filter((t) => t.a === "sure-yes" || t.a === "think-yes").length;
    return { yes, n: rows.length };
  };

  const caption =
    "These lists were written for this course in the style of the DRM procedure; they are not the published lists. Your result is one person on one short test, so treat it as a demonstration, not a measurement.";

  if (phase === "intro") {
    return (
      <Frame title="Try it: a false-memory word test" caption={caption}>
        <p className="text-sm">
          You will see 30 words, one at a time, about 1.3 seconds each. Try to remember as many as you can. Afterwards you will write down the words you
          remember, then answer some yes-or-no questions. It takes about two minutes. Do it before reading on.
        </p>
        <button
          type="button"
          className="mt-3 rounded-full border border-foreground bg-foreground px-4 py-1.5 text-sm text-background"
          onClick={() => {
            setIdx(0);
            setPhase("study");
          }}
        >
          Start the word list
        </button>
      </Frame>
    );
  }

  if (phase === "study") {
    return (
      <Frame title="Try it: a false-memory word test" caption={caption}>
        <div className="flex h-36 items-center justify-center rounded-lg border border-line" aria-live="polite">
          <span className="text-4xl font-semibold tracking-wide">{STUDY[idx]}</span>
        </div>
        <p className="mt-2 text-sm text-muted">
          Word {idx + 1} of {STUDY.length}
        </p>
      </Frame>
    );
  }

  if (phase === "recall") {
    return (
      <Frame title="Try it: a false-memory word test" caption={caption}>
        <label className="block text-sm">
          Write down every word you remember from the list, in any order. Do not guess wildly, but do not hold back either.
          <textarea
            className="mt-2 h-32 w-full rounded-lg border border-line bg-transparent p-2 font-mono text-sm"
            value={recall}
            onChange={(e) => setRecall(e.target.value)}
          />
        </label>
        <button
          type="button"
          className="mt-2 rounded-full border border-foreground bg-foreground px-4 py-1.5 text-sm text-background"
          onClick={() => setPhase("test")}
        >
          Done, go to the yes-or-no test
        </button>
      </Frame>
    );
  }

  if (phase === "test") {
    const i = answers.length;
    const item = test[i];
    return (
      <Frame title="Try it: a false-memory word test" caption={caption}>
        <p className="text-sm text-muted">
          Question {i + 1} of {test.length}. Was this word in the list you saw?
        </p>
        <div className="mt-2 flex h-24 items-center justify-center rounded-lg border border-line">
          <span className="text-3xl font-semibold">{item.word}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {ANSWERS.map((a) => (
            <button
              key={a.key}
              type="button"
              className="rounded-lg border border-line px-2 py-2 text-sm hover:border-foreground/40"
              onClick={() => {
                const next = [...answers, a.key];
                setAnswers(next);
                if (next.length >= test.length) setPhase("results");
              }}
            >
              {a.label}
            </button>
          ))}
        </div>
      </Frame>
    );
  }

  // Results
  const groups: { kind: Kind; label: string; colour: string }[] = [
    { kind: "studied", label: "Words that were shown", colour: C.a },
    { kind: "lure", label: "Lures (never shown)", colour: C.bad },
    { kind: "new", label: "Unrelated new words", colour: C.soft },
  ];
  const rates = groups.map((g) => ({ ...g, ...yesRate(g.kind) }));
  const W = 640;
  const H = 230;
  const top = 20;
  const bottom = 180;
  const summary = rates.map((r) => `${r.label}: you said yes to ${r.yes} of ${r.n}`).join(". ");

  return (
    <Frame title="Your results" caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={summary}>
        {[0, 0.5, 1].map((g) => (
          <g key={g}>
            <line x1={60} x2={W - 20} y1={bottom - g * (bottom - top)} y2={bottom - g * (bottom - top)} stroke={C.grid} />
            <text x={52} y={bottom - g * (bottom - top) + 4} textAnchor="end" fontSize="11" fill={C.soft}>
              {Math.round(g * 100)}%
            </text>
          </g>
        ))}
        {rates.map((r, k) => {
          const v = r.n ? r.yes / r.n : 0;
          const cx = 60 + ((W - 80) / 3) * (k + 0.5);
          const h = v * (bottom - top);
          return (
            <g key={r.kind}>
              <rect x={cx - 50} y={bottom - h} width={100} height={h} rx="4" fill={r.colour} />
              <text x={cx} y={bottom - h - 6} textAnchor="middle" fontSize="13" fill="currentColor">
                {r.yes} of {r.n}
              </text>
              <text x={cx} y={bottom + 20} textAnchor="middle" fontSize="12" fill="currentColor">
                {r.label}
              </text>
            </g>
          );
        })}
        <text x={20} y={12} fontSize="11" fill={C.soft}>
          How often you said a word was shown
        </text>
      </svg>
      <div className="mt-3 space-y-2 text-sm">
        <p>
          <strong>The lures were sleep, window and sweet.</strong> None of them was shown. Each list was built from words closely linked to one of them.
        </p>
        <ul className="list-disc pl-5">
          {test.map((t, i) =>
            t.kind === "lure" ? (
              <li key={t.word}>
                <strong>{t.word}</strong>: you answered &ldquo;{ANSWERS.find((a) => a.key === answers[i])?.label}&rdquo;
              </li>
            ) : null,
          )}
        </ul>
        <p>
          In free recall you wrote {recalledStudied} of the 30 shown words
          {recalledLures.length > 0 ? (
            <>
              , and you also wrote <strong>{recalledLures.join(", ")}</strong>, which {recalledLures.length === 1 ? "was" : "were"} never shown.
            </>
          ) : (
            <>, and none of the lures.</>
          )}
        </p>
        <button type="button" className="text-accent underline underline-offset-2" onClick={restart}>
          Reset the test
        </button>
      </div>
    </Frame>
  );
}
