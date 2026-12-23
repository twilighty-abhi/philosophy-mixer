"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

// An invented website and invented search results, for practising lateral reading
// (Wineburg and McGrew 2019). No real organisation, person or product is depicted.
type Move = { id: string; label: string; lateral: boolean; reveals: string };

const MOVES: Move[] = [
  {
    id: "about",
    label: "Read the About page",
    lateral: false,
    reveals: "\"Founded to bring independent science to families.\" A board of six \"senior researchers\" with smiling photographs.",
  },
  {
    id: "refs",
    label: "Look at the references",
    lateral: false,
    reveals: "Twelve neatly numbered footnotes, formatted like an academic paper. Most point to other articles on the same site.",
  },
  {
    id: "design",
    label: "Check the design and web address",
    lateral: false,
    reveals: "A .org address, a clean professional layout, a padlock in the browser bar and a badge reading \"Evidence reviewed\".",
  },
  {
    id: "name",
    label: "New tab: search the institute's name",
    lateral: true,
    reveals: "A news report says the institute was set up, and is funded, by a company that sells Brightleaf extract.",
  },
  {
    id: "person",
    label: "New tab: look up its lead researcher",
    lateral: true,
    reveals: "Her professional profile lists a background in marketing. Nothing in nutrition or medicine.",
  },
  {
    id: "claim",
    label: "New tab: search the claim itself",
    lateral: true,
    reveals: "A public health agency page and a review summary both describe the evidence that Brightleaf prevents colds as weak.",
  },
];

type Verdict = "trust" | "distrust" | "unsure";

const W = 640;
const H = 130;

export function LateralReadingExercise() {
  const [opened, setOpened] = useState<string[]>([]);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const vertical = opened.filter((id) => !MOVES.find((m) => m.id === id)?.lateral).length;
  const lateral = opened.length - vertical;
  const maxBar = 3;

  const open = (id: string) => {
    if (!opened.includes(id)) setOpened((o) => [...o, id]);
  };

  const feedback =
    verdict === null
      ? null
      : verdict === "trust"
        ? lateral === 0
          ? "On the page alone, the site looks credible, which is exactly the trap. Everything you checked was written or designed by the site itself. Try opening a new tab."
          : "Look again at what the new tabs showed: who funds the site, and what independent sources say about the claim."
        : verdict === "distrust"
          ? lateral === 0
            ? "Right conclusion, but nothing you looked at on the page gave you a reason for it. Open a new tab to see the evidence a fact-checker would use."
            : "That matches what the other sources show. The institute is funded by a company with a product to sell, and independent sources rate the claim as weakly supported."
          : lateral === 0
            ? "Fair, since the page cannot tell you who is behind it. A new tab can."
            : "Reasonable caution, though the outside sources give fairly clear reasons for doubt.";

  return (
    <Frame
      title="Try it: read vertically or laterally?"
      caption="The website, the product, the people and the search results are all invented for this exercise. The strategy comes from Wineburg and McGrew (2019), where professional fact-checkers left an unfamiliar site quickly to see what other sources said about it."
    >
      <div className="rounded-lg border border-line p-4">
        <p className="text-xs text-muted">northvale-nutrition-institute.org</p>
        <p className="mt-1 font-semibold">Northvale Institute for Nutrition Policy</p>
        <p className="mt-2 text-sm">
          &ldquo;Our independent review of the evidence finds that a daily dose of Brightleaf extract prevents winter colds. Families deserve to know.&rdquo;
        </p>
      </div>
      <p className="mt-3 text-sm text-muted">You have time for a few checks. Choose what to look at.</p>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold">Stay on the page</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {MOVES.filter((m) => !m.lateral).map((m) => (
              <Pill key={m.id} active={opened.includes(m.id)} onClick={() => open(m.id)}>
                {m.label}
              </Pill>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Leave the page</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {MOVES.filter((m) => m.lateral).map((m) => (
              <Pill key={m.id} active={opened.includes(m.id)} onClick={() => open(m.id)}>
                {m.label}
              </Pill>
            ))}
          </div>
        </div>
      </div>
      {opened.length > 0 && (
        <ul className="mt-3 space-y-2 text-sm">
          {opened.map((id) => {
            const m = MOVES.find((x) => x.id === id)!;
            return (
              <li key={id} className="rounded-md border border-line px-3 py-2">
                <span className="font-semibold" style={{ color: m.lateral ? C.a : C.b }}>
                  {m.lateral ? "Other sources" : "The site about itself"}:
                </span>{" "}
                {m.reveals}
              </li>
            );
          })}
        </ul>
      )}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`Checks so far: ${vertical} on the page itself, ${lateral} using other sources.`}
      >
        {[
          { label: "Checks on the page itself", n: vertical, colour: C.b },
          { label: "Checks using other sources", n: lateral, colour: C.a },
        ].map((r, k) => (
          <g key={r.label}>
            <text x="0" y={30 + k * 55} fontSize="13" fill="currentColor">
              {r.label}
            </text>
            <rect x="230" y={14 + k * 55} width={W - 260} height="24" rx="4" fill={C.grid} />
            <rect x="230" y={14 + k * 55} width={((W - 260) * r.n) / maxBar} height="24" rx="4" fill={r.colour} />
            <text x={W - 20} y={31 + k * 55} textAnchor="end" fontSize="13" fill="currentColor">
              {r.n}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-3">
        <p className="text-sm font-semibold">Is this a trustworthy source on whether Brightleaf prevents colds?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <Pill active={verdict === "trust"} onClick={() => setVerdict("trust")}>
            Trustworthy
          </Pill>
          <Pill active={verdict === "distrust"} onClick={() => setVerdict("distrust")}>
            Not trustworthy on this
          </Pill>
          <Pill active={verdict === "unsure"} onClick={() => setVerdict("unsure")}>
            Cannot tell yet
          </Pill>
        </div>
        {feedback && <p className="mt-2 text-sm">{feedback}</p>}
      </div>
      <button
        type="button"
        className="mt-3 text-sm text-accent underline underline-offset-2"
        onClick={() => {
          setOpened([]);
          setVerdict(null);
        }}
      >
        Start again
      </button>
    </Frame>
  );
}
