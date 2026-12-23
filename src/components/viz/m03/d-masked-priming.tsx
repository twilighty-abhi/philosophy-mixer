"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { C, Frame, Pill, rng } from "../shared";

// Word pairs and nonwords written for this demo. They are not taken from any study.
const PAIRS: [string, string][] = [
  ["doctor", "nurse"],
  ["bread", "butter"],
  ["cat", "dog"],
  ["salt", "pepper"],
  ["king", "queen"],
  ["table", "chair"],
  ["hot", "cold"],
  ["sun", "moon"],
  ["needle", "thread"],
  ["cup", "saucer"],
  ["black", "white"],
  ["boy", "girl"],
  ["day", "night"],
  ["knife", "fork"],
  ["bee", "honey"],
  ["lock", "key"],
  ["shoe", "sock"],
  ["river", "water"],
  ["lion", "tiger"],
  ["pen", "paper"],
];
const NONWORDS = ["flirb", "nurve", "sploon", "dreet", "brimple", "gorth", "plave", "turnel", "wesk", "cronder"];
const MASK = "#########";

type Kind = "related" | "unrelated" | "nonword";
type Trial = { prime: string; target: string; kind: Kind };
type Result = { kind: Kind; rt: number; correct: boolean; primeMs: number };

function makeTrials(seed: number): Trial[] {
  const rand = rng(seed);
  const shuffle = <T,>(xs: T[]) => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pairs = shuffle(PAIRS);
  const rel = pairs.slice(0, 10).map(([p, t]) => ({ prime: p, target: t, kind: "related" as const }));
  const un = pairs.slice(10);
  // Unrelated: each target gets the prime from a different pair.
  const unrel = un.map(([, t], i) => ({ prime: un[(i + 3) % un.length][0], target: t, kind: "unrelated" as const }));
  const non = NONWORDS.map((t, i) => ({ prime: pairs[i][0], target: t, kind: "nonword" as const }));
  return shuffle<Trial>([...rel, ...unrel, ...non]);
}

const DURATIONS = [
  { frames: 2, label: "2 frames (about 33 ms on a 60 Hz screen)" },
  { frames: 3, label: "3 frames (about 50 ms)" },
  { frames: 30, label: "Visible: 30 frames (about 500 ms)" },
];

const W = 640;
const H = 220;
const PAD = { l: 110, r: 20, t: 14, b: 30 };

export function UnconsciousMaskedPriming() {
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [awaiting, setAwaiting] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [frames, setFrames] = useState(3);
  const [runs, setRuns] = useState(0);
  const [saw, setSaw] = useState<"" | "no" | "some" | "yes">("");
  const screen = useRef<HTMLDivElement>(null);
  const trials = useRef<Trial[]>([]);
  const index = useRef(0);
  const t0 = useRef(0);
  const primeMs = useRef(0);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const runTrial = useCallback(
    (primeFrames: number) => {
      const tr = trials.current[index.current];
      const show = (text: string) => {
        if (screen.current) screen.current.textContent = text;
      };
      const afterFrames = (n: number, cb: (now: number) => void) => {
        let c = 0;
        const step = (now: number) => {
          if (!alive.current) return;
          c++;
          if (c >= n) cb(now);
          else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      afterFrames(1, () => show("+"));
      afterFrames(31, () => {
        show(MASK);
        afterFrames(30, () => {
          show(tr.prime.toUpperCase());
          afterFrames(1, (start) => {
            afterFrames(primeFrames, (end) => {
              primeMs.current = end - start;
              show(MASK);
              afterFrames(6, () => {
                show(tr.target.toUpperCase());
                afterFrames(1, (now) => {
                  t0.current = now;
                  setAwaiting(true);
                });
              });
            });
          });
        });
      });
    },
    [],
  );

  const respond = useCallback(
    (saidWord: boolean) => {
      const tr = trials.current[index.current];
      const rt = performance.now() - t0.current;
      const correct = saidWord === (tr.kind !== "nonword");
      setAwaiting(false);
      const shown = primeMs.current;
      setResults((r) => [...r, { kind: tr.kind, rt, correct, primeMs: shown }]);
      if (screen.current) screen.current.textContent = "";
      index.current++;
      if (index.current >= trials.current.length) {
        setPhase("done");
        return;
      }
      setTimeout(() => {
        if (alive.current) runTrial(frames);
      }, 400);
    },
    [frames, runTrial],
  );

  useEffect(() => {
    if (!awaiting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "j" || e.key === "J") respond(true);
      if (e.key === "f" || e.key === "F") respond(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [awaiting, respond]);

  function start() {
    trials.current = makeTrials(11 + runs);
    index.current = 0;
    setRuns((r) => r + 1);
    setResults([]);
    setSaw("");
    setPhase("running");
    runTrial(frames);
  }

  const good = results.filter((r) => r.kind !== "nonword" && r.correct && r.rt > 150 && r.rt < 2000);
  const mean = (k: Kind) => {
    const xs = good.filter((r) => r.kind === k).map((r) => r.rt);
    return xs.length ? xs.reduce((s, v) => s + v, 0) / xs.length : NaN;
  };
  const mRel = mean("related");
  const mUn = mean("unrelated");
  const primeAvg = results.length ? results.reduce((s, r) => s + r.primeMs, 0) / results.length : NaN;
  const accuracy = results.length ? results.filter((r) => r.correct).length / results.length : NaN;

  const maxRt = Math.max(1000, ...good.map((r) => r.rt));
  const x = (v: number) => PAD.l + (v / maxRt) * (W - PAD.l - PAD.r);
  const rows: { k: Kind; label: string; colour: string; m: number }[] = [
    { k: "related", label: "Related prime", colour: C.a, m: mRel },
    { k: "unrelated", label: "Unrelated prime", colour: C.b, m: mUn },
  ];
  const rowY = (i: number) => PAD.t + 40 + i * 80;

  return (
    <Frame
      title="Try it: a masked priming demo"
      caption="This demo shows the logic of masked priming, not laboratory precision. Browsers cannot guarantee exact display times: a frame lasts about 17 ms only on a 60 Hz screen, and the page reports what it measured. With 10 trials per condition, a difference of a few tens of milliseconds can easily be chance. A real experiment uses many more trials and people, and checks awareness with an objective test, not just a question."
    >
      {phase === "idle" && (
        <div className="space-y-3 text-sm">
          <p>
            Each trial: a cross, a row of #, a word flashed very briefly, another row of #, then a letter string. Decide as fast as you can whether the last string is a real
            English word. Press <kbd>J</kbd> or the button for a word, <kbd>F</kbd> for not a word. There are 30 trials, about two minutes.
          </p>
          <div className="flex flex-wrap gap-2">
            {DURATIONS.map((d) => (
              <Pill key={d.frames} active={frames === d.frames} onClick={() => setFrames(d.frames)}>
                {d.label}
              </Pill>
            ))}
          </div>
          <button type="button" className="rounded-full border border-foreground bg-foreground px-3 py-1 text-background" onClick={start}>
            Start
          </button>
        </div>
      )}

      {phase === "running" && (
        <div className="text-sm">
          <div
            ref={screen}
            aria-live="off"
            className="flex h-28 items-center justify-center rounded-lg border border-line font-mono text-3xl tracking-widest"
          />
          <div className="mt-3 flex items-center justify-between gap-2">
            <button type="button" disabled={!awaiting} onClick={() => respond(false)} className="rounded-lg border border-line px-4 py-2 disabled:opacity-40">
              F: Not a word
            </button>
            <span className="text-muted tabular-nums">
              Trial {Math.min(results.length + 1, 30)} of 30
            </span>
            <button type="button" disabled={!awaiting} onClick={() => respond(true)} className="rounded-lg border border-line px-4 py-2 disabled:opacity-40">
              J: Word
            </button>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="text-sm">
          <p className="font-medium">First, before you look at the numbers: could you read any of the flashed words?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill active={saw === "no"} onClick={() => setSaw("no")}>
              No, never
            </Pill>
            <Pill active={saw === "some"} onClick={() => setSaw("some")}>
              Sometimes
            </Pill>
            <Pill active={saw === "yes"} onClick={() => setSaw("yes")}>
              Usually
            </Pill>
          </div>
          {saw && (
            <>
              <p className="mt-3 text-muted">
                {saw === "no"
                  ? "Your report says the primes were not visible to you. A researcher would still want an objective check, such as asking you to pick the flashed word from two options, because \"I saw nothing\" and \"I could not have guessed above chance\" are different claims."
                  : "Then for you, at this setting, the primes were not fully unconscious. This is the central problem in the field: proving that a stimulus really stayed outside awareness."}
              </p>
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="mt-3 w-full"
                role="img"
                aria-label={`Your response times on correct word trials. Related prime mean ${Number.isNaN(mRel) ? "not available" : Math.round(mRel) + " ms"}, unrelated prime mean ${Number.isNaN(mUn) ? "not available" : Math.round(mUn) + " ms"}.`}
              >
                {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                  <g key={f}>
                    <line x1={x(f * maxRt)} x2={x(f * maxRt)} y1={PAD.t} y2={H - PAD.b} stroke={C.grid} />
                    <text x={x(f * maxRt)} y={H - 10} textAnchor="middle" fontSize="11" fill={C.soft}>
                      {Math.round(f * maxRt)} ms
                    </text>
                  </g>
                ))}
                {rows.map((row, i) => (
                  <g key={row.k}>
                    <text x={PAD.l - 10} y={rowY(i) + 4} textAnchor="end" fontSize="12" fill="currentColor">
                      {row.label}
                    </text>
                    {good
                      .filter((r) => r.kind === row.k)
                      .map((r, j) => (
                        <circle key={j} cx={x(r.rt)} cy={rowY(i) + ((j % 5) - 2) * 6} r="5" fill={row.colour} fillOpacity="0.55" />
                      ))}
                    {!Number.isNaN(row.m) && (
                      <line x1={x(row.m)} x2={x(row.m)} y1={rowY(i) - 22} y2={rowY(i) + 22} stroke={row.colour} strokeWidth="3" />
                    )}
                  </g>
                ))}
              </svg>
              <p className="mt-2">
                Mean, related: <strong className="tabular-nums">{Number.isNaN(mRel) ? "n/a" : `${Math.round(mRel)} ms`}</strong> · unrelated:{" "}
                <strong className="tabular-nums">{Number.isNaN(mUn) ? "n/a" : `${Math.round(mUn)} ms`}</strong>
                {!Number.isNaN(mRel) && !Number.isNaN(mUn) && (
                  <span className="text-muted"> · difference {Math.round(mUn - mRel)} ms</span>
                )}
              </p>
              <p className="mt-1 text-muted">
                Accuracy {Number.isNaN(accuracy) ? "n/a" : `${Math.round(accuracy * 100)}%`}. Measured prime display: about{" "}
                {Number.isNaN(primeAvg) ? "n/a" : `${Math.round(primeAvg)} ms`} on your screen. Each dot is one trial; the bar is the mean. Look at how much the dots spread compared with
                the gap between the means.
              </p>
              <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={() => setPhase("idle")}>
                Try again with a different setting
              </button>
            </>
          )}
        </div>
      )}
    </Frame>
  );
}
