"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// The Asian disease problem (Tversky and Kahneman 1981) in both frames. The learner sees the frames
// in random order and chooses in each; the result compares their choices with the original groups:
// 72% chose the sure option in the gain frame (n = 152); 78% chose the gamble in the loss frame (n = 155).

type FrameKey = "gain" | "loss";

const SETUP = "A disease is expected to kill 600 people. Two programmes to fight it have been proposed. Which do you favour?";

const FRAMES: Record<FrameKey, { sure: string; gamble: string; sureLabel: string; gambleLabel: string; original: number; n: number }> = {
  gain: {
    sureLabel: "Programme A",
    sure: "200 people will be saved.",
    gambleLabel: "Programme B",
    gamble: "A 1/3 chance that all 600 people will be saved, and a 2/3 chance that nobody will be saved.",
    original: 72,
    n: 152,
  },
  loss: {
    sureLabel: "Programme C",
    sure: "400 people will die.",
    gambleLabel: "Programme D",
    gamble: "A 1/3 chance that nobody will die, and a 2/3 chance that all 600 people will die.",
    original: 22,
    n: 155,
  },
};

export function FramingDemo() {
  const [order, setOrder] = useState<FrameKey[] | null>(null);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<Record<FrameKey, "sure" | "gamble" | null>>({ gain: null, loss: null });

  function start() {
    setOrder(Math.random() < 0.5 ? ["gain", "loss"] : ["loss", "gain"]);
    setStep(0);
    setChoice({ gain: null, loss: null });
  }

  function pick(k: FrameKey, c: "sure" | "gamble") {
    setChoice((prev) => ({ ...prev, [k]: c }));
    setStep((s) => s + 1);
  }

  const done = order !== null && step >= 2;
  const flipped = done && choice.gain !== choice.loss;

  const W = 560;
  const H = 170;
  const bx = (v: number) => 150 + (v / 100) * (W - 190);

  return (
    <Frame
      title="Try it: one disease, two descriptions"
      caption="Original figures from Tversky and Kahneman (1981), as reported in secondary sources: in the gain frame 72% of 152 people chose the sure programme; in the loss frame 78% of 155 chose the gamble, so 22% chose the sure one. The two groups were different people; here you answer both, which makes it easier to stay consistent."
    >
      <div className="space-y-3 text-sm">
        {order === null && (
          <>
            <p>You will see the same decision described in two ways, in random order. Choose in each.</p>
            <button type="button" onClick={start} className="rounded-full border border-foreground bg-foreground px-4 py-1.5 text-background">
              Start
            </button>
          </>
        )}

        {order !== null && !done && (
          <>
            <p className="text-muted">Description {step + 1} of 2</p>
            <p className="font-medium">{SETUP}</p>
            {(() => {
              const k = order[step];
              const f = FRAMES[k];
              return (
                <div className="flex flex-col gap-2">
                  {(["sure", "gamble"] as const).map((c) => (
                    <button key={c} type="button" onClick={() => pick(k, c)} className="rounded-lg border border-line px-3 py-2 text-left hover:border-foreground/40">
                      <strong>{c === "sure" ? f.sureLabel : f.gambleLabel}:</strong> {c === "sure" ? f.sure : f.gamble}
                    </button>
                  ))}
                </div>
              );
            })()}
          </>
        )}

        {done && (
          <div className="space-y-3" aria-live="polite">
            <p>
              In the &ldquo;saved&rdquo; description you chose <strong>{choice.gain === "sure" ? "the sure programme (A)" : "the gamble (B)"}</strong>. In the
              &ldquo;die&rdquo; description you chose <strong>{choice.loss === "sure" ? "the sure programme (C)" : "the gamble (D)"}</strong>.{" "}
              {flipped
                ? "Your choice flipped with the wording. A and C are the same outcome (200 live, 400 die), and so are B and D."
                : "You stayed consistent. A and C are the same outcome (200 live, 400 die), and so are B and D. In the original study each group saw only one version, and the majority preference reversed between the two groups."}
            </p>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full"
              role="img"
              aria-label="Share choosing the sure programme in the original study: 72% in the saved frame, 22% in the die frame."
            >
              <text x={10} y={18} fontSize="12" fill={C.soft}>
                Share choosing the sure programme, original study
              </text>
              {(["gain", "loss"] as const).map((k, i) => {
                const f = FRAMES[k];
                const y = 40 + i * 60;
                return (
                  <g key={k}>
                    <text x={10} y={y + 20} fontSize="12" fill="currentColor">
                      {k === "gain" ? "“saved” wording" : "“die” wording"}
                    </text>
                    <rect x={bx(0)} y={y} width={bx(100) - bx(0)} height={30} fill={C.grid} rx={4} />
                    <rect x={bx(0)} y={y} width={bx(f.original) - bx(0)} height={30} fill={k === "gain" ? C.a : C.b} rx={4} />
                    <text x={bx(f.original) + 6} y={y + 20} fontSize="12" fontWeight="600" fill="currentColor">
                      {f.original}%
                    </text>
                    <text x={bx(100)} y={y + 46} textAnchor="end" fontSize="11" fill={C.soft}>
                      n = {f.n}
                    </text>
                  </g>
                );
              })}
            </svg>
            <button type="button" onClick={start} className="text-accent underline underline-offset-2">
              Start again
            </button>
          </div>
        )}
      </div>
    </Frame>
  );
}
