"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Figures from the module research brief:
// - Henrich, Heine and Norenzayan (2010), citing Arnett (2008): top journals in six subdisciplines,
//   2003-2007: 68% of subjects from the US, 96% from Western industrialised countries, which hold
//   about 12% of the world's population.
// - Thalmayer, Toscanelli and Arnett (2021): same six journals, 2014-2018: authors and samples a
//   little over 60% American; majority-world authors and samples 4-5%.
type View = "studied" | "world" | "later";

const GREY = "color-mix(in oklab, currentColor 18%, transparent)";

function Waffle({ parts, label }: { parts: { n: number; colour: string }[]; label: string }) {
  const cells: string[] = [];
  for (const p of parts) for (let i = 0; i < p.n; i++) cells.push(p.colour);
  while (cells.length < 100) cells.push(GREY);
  const S = 22;
  return (
    <svg viewBox={`0 0 ${10 * S} ${10 * S}`} className="mx-auto w-full max-w-[260px]" role="img" aria-label={label}>
      {cells.map((c, i) => (
        <rect key={i} x={(i % 10) * S + 1.5} y={Math.floor(i / 10) * S + 1.5} width={S - 3} height={S - 3} rx={3} fill={c} />
      ))}
    </svg>
  );
}

function Key({ colour, text }: { colour: string; text: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="inline-block h-3 w-3 shrink-0 rounded-sm" style={{ background: colour }} />
      {text}
    </span>
  );
}

export function WeirdSampleWaffle() {
  const [view, setView] = useState<View>("studied");

  return (
    <Frame
      title="Who psychology studies, and who lives on Earth"
      caption="Each square is 1% of the total. Research figures: Henrich, Heine and Norenzayan (2010), citing Arnett's count of top journals in six areas of psychology, 2003 to 2007. The 2014 to 2018 view uses Thalmayer, Toscanelli and Arnett (2021), which reports approximate figures, so it is shown as text and bars, not squares."
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={view === "studied"} onClick={() => setView("studied")}>
          Research participants, 2003 to 2007
        </Pill>
        <Pill active={view === "world"} onClick={() => setView("world")}>
          World population
        </Pill>
        <Pill active={view === "later"} onClick={() => setView("later")}>
          What changed by 2014 to 2018
        </Pill>
      </div>

      {view === "studied" && (
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[260px_1fr]">
          <Waffle
            parts={[{ n: 68, colour: C.b }, { n: 28, colour: C.a }]}
            label="100 squares: 68 from the United States, 28 from other Western industrialised countries, 4 from the rest of the world."
          />
          <div className="space-y-2 text-sm">
            <Key colour={C.b} text="68%: United States" />
            <Key colour={C.a} text="28%: other Western industrialised countries (96% Western in total)" />
            <Key colour={GREY} text="4%: the rest of the world" />
            <p className="pt-2 text-muted">In the Journal of Personality and Social Psychology, 67% of the American samples were made up only of psychology undergraduates.</p>
          </div>
        </div>
      )}

      {view === "world" && (
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[260px_1fr]">
          <Waffle
            parts={[{ n: 12, colour: C.a }]}
            label="100 squares: about 12 for the Western industrialised countries, 88 for the rest of the world."
          />
          <div className="space-y-2 text-sm">
            <Key colour={C.a} text="About 12%: the Western industrialised countries that supplied 96% of participants" />
            <Key colour={GREY} text="About 88%: everyone else" />
            <p className="pt-2 text-muted">The United States alone is under 5% of the world&apos;s population (Arnett 2008), yet supplied 68% of participants.</p>
          </div>
        </div>
      )}

      {view === "later" && (
        <div className="mt-4 space-y-4 text-sm">
          <svg viewBox="0 0 600 120" className="w-full" role="img" aria-label="American share of authors and samples: 68% of subjects in 2003 to 2007, a little over 60% in 2014 to 2018.">
            {[
              { y: 10, label: "2003 to 2007 (subjects)", v: 68, text: "68%" },
              { y: 60, label: "2014 to 2018 (authors and samples)", v: 60, text: "a little over 60%" },
            ].map((r) => (
              <g key={r.label}>
                <text x={0} y={r.y + 14} fontSize="12" fill="currentColor">
                  {r.label}
                </text>
                <rect x={220} y={r.y} width={340} height={22} rx={4} fill={GREY} />
                <rect x={220} y={r.y} width={(r.v / 100) * 340} height={22} rx={4} fill={C.b} />
                <text x={226 + (r.v / 100) * 340} y={r.y + 15} fontSize="12" fill="currentColor">
                  {r.text}
                </text>
              </g>
            ))}
            <text x={220} y={110} fontSize="11" fill={C.soft}>
              Share that was American
            </text>
          </svg>
          <p>
            The American share fell, but mainly because more authors and samples came from other English-speaking and Western European countries. Authors and
            samples from the majority world were still only 4 to 5%.
          </p>
        </div>
      )}
    </Frame>
  );
}
