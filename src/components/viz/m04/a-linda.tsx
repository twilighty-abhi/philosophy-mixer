"use client";

import { useState } from "react";
import { C, Frame, Slider } from "../shared";

// The Linda problem asked two ways: first as a single-case probability question,
// then as a frequency question about 100 women who fit the description, drawn as a 10 x 10 grid
// so the learner can see that "bank teller and feminist" is a subset of "bank teller".

const OPTIONS = ["Linda is a bank teller.", "Linda is a bank teller and is active in the feminist movement."];

export function LindaProblem() {
  const [choice, setChoice] = useState<number | null>(null);
  const [tellers, setTellers] = useState(10);
  const [both, setBoth] = useState(15);

  const impossible = both > tellers;
  const cell = 26;
  const W = cell * 10 + 4;

  return (
    <Frame
      title="Try it: the Linda problem, two ways"
      caption="Part 1 is a shortened version of the problem in Tversky and Kahneman (1983). Part 2 asks the same thing as counts out of 100. The grid is a picture of the logic, not data: whatever numbers you choose, the feminist bank tellers have to fit inside the bank tellers."
    >
      <div className="space-y-3 text-sm">
        <p className="rounded-lg border border-line p-3">
          Linda is 31 years old, single, outspoken, and studied philosophy. <strong>Which is more probable?</strong>
        </p>
        <div className="flex flex-col gap-2">
          {OPTIONS.map((o, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={choice === i}
              onClick={() => setChoice(i)}
              className={`rounded-lg border px-3 py-2 text-left ${choice === i ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
            >
              ({String.fromCharCode(97 + i)}) {o}
            </button>
          ))}
        </div>
        {choice !== null && (
          <p aria-live="polite">
            {choice === 1
              ? "You chose (b), as did 85% of 142 students at the University of British Columbia in the original test. But (b) cannot be more probable than (a): every feminist bank teller is also a bank teller."
              : "You chose (a), the logically safe answer. In the original test, 85% of 142 students at the University of British Columbia chose (b)."}
          </p>
        )}
      </div>

      {choice !== null && (
        <div className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
          <p>
            <strong>Part 2.</strong> Now picture 100 women who all fit Linda&rsquo;s description. Set your guesses.
          </p>
          <Slider label="How many are bank tellers?" value={tellers} min={0} max={100} step={1} onChange={setTellers} />
          <Slider label="How many are bank tellers and active feminists?" value={both} min={0} max={100} step={1} onChange={setBoth} />
          <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
            <svg
              viewBox={`0 0 ${W} ${W}`}
              className="w-full max-w-64"
              role="img"
              aria-label={`Grid of 100 women. ${tellers} marked as bank tellers, ${both} marked as feminist bank tellers.${impossible ? " That is impossible, because the second group must be inside the first." : ""}`}
            >
              {Array.from({ length: 100 }, (_, i) => {
                const cx = 2 + (i % 10) * cell + cell / 2;
                const cy = 2 + Math.floor(i / 10) * cell + cell / 2;
                const isTeller = i < tellers;
                const isBoth = i < both;
                const fill = isTeller ? C.a : "transparent";
                const stroke = isBoth ? (isTeller ? C.b : C.bad) : C.grid;
                return (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r={9} fill={fill} fillOpacity={0.55} stroke={stroke} strokeWidth={isBoth ? 3 : 1.5} />
                    {isBoth && !isTeller && (
                      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.bad}>
                        !
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full" style={{ background: C.a, opacity: 0.7 }} /> bank teller
              </p>
              <p className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full border-[3px]" style={{ borderColor: C.b }} /> bank teller and feminist
              </p>
              <p aria-live="polite" className={impossible ? "font-semibold text-[#c2410c]" : ""}>
                {impossible
                  ? `You have ${both} feminist bank tellers but only ${tellers} bank tellers. The ${both - tellers} marked "!" would be feminist bank tellers who are not bank tellers, which cannot exist.`
                  : `${both} of your ${tellers} bank tellers are also feminists. The smaller group sits inside the larger one, as it must.`}
              </p>
              <p className="text-muted">
                Asked as counts like this, the error becomes much less common in experiments (Hertwig and Gigerenzer 1999), because one group is visibly inside the other.
              </p>
            </div>
          </div>
        </div>
      )}
    </Frame>
  );
}
