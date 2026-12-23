"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// Real figures, drawn to scale.
// Grinberg et al. (2019), Science: on Twitter in 2016, 1% of a panel of registered US voters accounted for
// 80% of exposures to fake news sources, and 0.1% for nearly 80% of the fake news sources shared.
// Allen et al. (2020), Science Advances: news is at most 14.2% of Americans' daily media diet; fake news is 0.15%.
type Mode = "seen" | "shared" | "diet";

const COLS = 50;
const ROWS = 20; // 1,000 dots
const CELL = 12;
const W = COLS * CELL;
const H = ROWS * CELL;

export function FakeNewsConcentration() {
  const [mode, setMode] = useState<Mode>("seen");
  const top = mode === "seen" ? 10 : 1; // dots out of 1,000
  const topLabel = mode === "seen" ? "1% of users" : "0.1% of users";
  const share = mode === "seen" ? "80% of all exposures to fake news sources" : "nearly 80% of the fake news sources shared";

  return (
    <Frame
      title="How concentrated is fake news?"
      caption={
        mode === "diet"
          ? "Real data from Allen and colleagues (2020), a nationally representative sample of mobile, desktop and television use in the United States. Bar widths are to scale: the fake news slice is a sliver."
          : "Real data from Grinberg and colleagues (2019), a panel of registered US voters on Twitter during the 2016 election. Each dot is 0.1% of the panel. The figures are for that panel, not for all social media users."
      }
    >
      <div className="flex flex-wrap gap-2">
        <Pill active={mode === "seen"} onClick={() => setMode("seen")}>
          Who saw it
        </Pill>
        <Pill active={mode === "shared"} onClick={() => setMode("shared")}>
          Who shared it
        </Pill>
        <Pill active={mode === "diet"} onClick={() => setMode("diet")}>
          Share of the media day
        </Pill>
      </div>

      {mode !== "diet" ? (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-3 w-full"
            role="img"
            aria-label={`A grid of 1,000 dots standing for the panel of users. ${top} ${top === 1 ? "dot is" : "dots are"} highlighted: ${topLabel} accounted for ${share}.`}
          >
            {Array.from({ length: COLS * ROWS }, (_, k) => {
              const hot = k < top;
              return (
                <circle
                  key={k}
                  cx={(k % COLS) * CELL + CELL / 2}
                  cy={Math.floor(k / COLS) * CELL + CELL / 2}
                  r={hot ? 5 : 3.2}
                  fill={hot ? C.b : C.grid}
                />
              );
            })}
          </svg>
          <p className="mt-3 text-sm">
            <strong style={{ color: C.b }}>{topLabel}</strong> ({top} {top === 1 ? "dot" : "dots"} of 1,000) accounted for <strong>{share}</strong>. The other
            99{mode === "seen" ? "" : ".9"}% accounted for the rest.
          </p>
        </>
      ) : (
        <>
          <svg
            viewBox="0 0 600 130"
            className="mt-3 w-full"
            role="img"
            aria-label="A bar for a whole day of media. News of any kind is at most 14.2% of it. Fake news is 0.15%."
          >
            <rect x="0" y="20" width="600" height="40" fill={C.grid} rx="3" />
            <rect x="0" y="20" width={600 * 0.142} height="40" fill={C.a} rx="3" />
            <rect x="0" y="20" width={Math.max(1.5, 600 * 0.0015)} height="40" fill={C.b} />
            <text x="0" y="12" fontSize="12" fill={C.soft}>
              One day of media use
            </text>
            <line x1={600 * 0.142} x2={600 * 0.142} y1="60" y2="78" stroke={C.a} />
            <text x={600 * 0.142} y="92" fontSize="12" fill="currentColor" textAnchor="middle">
              news of any kind: at most 14.2%
            </text>
            <line x1="1" x2="1" y1="60" y2="108" stroke={C.b} />
            <text x="6" y="122" fontSize="12" fill="currentColor">
              fake news: 0.15%
            </text>
          </svg>
          <p className="mt-3 text-sm">
            Most of the news people did consume came from television, roughly five times the amount consumed online.
          </p>
        </>
      )}
    </Frame>
  );
}
