"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

type Case = {
  key: "switch" | "footbridge";
  title: string;
  text: string;
  public: number;
  publicLabel: string;
  philosophers?: number;
};

// Case wording is the course's own summary of the classic cases. Percentages are from the research brief:
// Hauser and colleagues (2007), first-trial comparison, N = 2,646; Bourget and Chalmers (2014), 2009 PhilPapers survey, 931 respondents.
const CASES: Case[] = [
  {
    key: "switch",
    title: "The switch",
    text: "A runaway trolley will kill five people on the track ahead. You are standing by a switch. If you pull it, the trolley turns onto a side track, where it will kill one person instead. Is it morally permissible to pull the switch?",
    public: 89,
    publicLabel: "Moral Sense Test: \"permissible\"",
    philosophers: 68.2,
  },
  {
    key: "footbridge",
    title: "The footbridge",
    text: "The same trolley, the same five people. This time you are on a footbridge above the track, next to a large stranger. If you push him off, his body will stop the trolley. He will die; the five will live. Is it morally permissible to push him?",
    public: 11,
    publicLabel: "Moral Sense Test: \"permissible\"",
  },
];

const EXPLANATIONS = [
  { name: "Means versus side effect", text: "In the footbridge case the stranger is used as a means: his body is the tool that stops the trolley. In the switch case the one person's death is a foreseen side effect. (This is the doctrine of double effect.)" },
  { name: "Up close and personal", text: "Pushing someone with your own hands is personal in a way that pulling a lever is not." },
  { name: "Physical force", text: "The footbridge case involves direct physical force on the victim." },
];

export function TrolleyJudge() {
  const [ans, setAns] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState(false);
  const both = ans.switch !== undefined && ans.footbridge !== undefined;
  const W = 520;
  const H = 210;
  const PAD = { l: 150, r: 40, t: 10 };
  const bx = (v: number) => PAD.l + (v / 100) * (W - PAD.l - PAD.r);

  type Row = { label: string; value: number | null; colour: string; you?: boolean };
  const rows: { group: string; items: Row[] }[] = CASES.map((c) => ({
    group: c.title,
    items: [
      { label: "You", value: ans[c.key] === undefined ? null : ans[c.key] ? 100 : 0, colour: C.b, you: true },
      { label: "Public (Hauser 2007)", value: c.public, colour: C.a },
      ...(c.philosophers !== undefined ? [{ label: "Philosophers (2009)", value: c.philosophers, colour: C.good }] : []),
    ],
  }));
  const groupH = (n: number) => 18 + n * 24 + 8;
  const laid = rows.map((g, i) => ({
    ...g,
    top: PAD.t + rows.slice(0, i).reduce((sum, r) => sum + groupH(r.items.length), 0),
  }));

  const pattern =
    !both ? "" :
    ans.switch && !ans.footbridge ? "You allowed the switch but not the push: the most common pattern, and the one the trolley problem asks you to justify." :
    ans.switch && ans.footbridge ? "You allowed both. That is consistent with judging by outcomes alone (five lives against one), the view most people resist in the footbridge case." :
    !ans.switch && !ans.footbridge ? "You allowed neither. That is consistent with a strong constraint against killing, even to save more lives. Few people in either group shown refused the switch." :
    "You allowed the push but not the switch. Few people give this pattern. What principle could support it?";

  return (
    <Frame
      title="Try it: judge two trolley cases, then compare"
      caption="Public figures: Hauser and colleagues (2007), web-based Moral Sense Test, first trial, 2,646 people, mostly from English-speaking countries. Philosophers: 2009 PhilPapers survey (Bourget and Chalmers 2014), 931 respondents; 68.2% chose to switch, 7.6% not to switch and 24.2% gave another answer. The two surveys asked differently worded questions."
    >
      <div className="space-y-3">
        {CASES.map((c) => (
          <div key={c.key} className="rounded-lg border border-line p-3 text-sm">
            <p className="font-semibold">{c.title}</p>
            <p className="mt-1">{c.text}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  aria-pressed={ans[c.key] === v}
                  disabled={shown}
                  onClick={() => setAns((s) => ({ ...s, [c.key]: v }))}
                  className={`rounded-full border px-3 py-1 text-xs ${ans[c.key] === v ? "border-foreground bg-foreground text-background" : "border-line"}`}
                >
                  {v ? "Permissible" : "Not permissible"}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!both || shown}
          onClick={() => setShown(true)}
          className="rounded-lg border border-foreground px-4 py-2 text-sm disabled:opacity-40"
        >
          Show how others judged
        </button>
        <button
          type="button"
          className="text-sm text-accent underline underline-offset-2"
          onClick={() => {
            setAns({});
            setShown(false);
          }}
        >
          Start again
        </button>
      </div>
      {shown && (
        <>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-4 w-full"
            role="img"
            aria-label={`Switch: you said ${ans.switch ? "permissible" : "not permissible"}; 89% of the public said permissible; 68.2% of philosophers chose to switch. Footbridge: you said ${ans.footbridge ? "permissible" : "not permissible"}; 11% of the public said permissible.`}
          >
            {[0, 50, 100].map((g) => (
              <g key={g}>
                <line x1={bx(g)} x2={bx(g)} y1={PAD.t} y2={H - 16} stroke={C.grid} />
                <text x={bx(g)} y={H - 4} textAnchor="middle" fontSize="10" fill={C.soft}>
                  {g}%
                </text>
              </g>
            ))}
            {laid.map((g) => (
              <g key={g.group}>
                <text x={4} y={g.top + 12} fontSize="12" fontWeight={600} fill="currentColor">
                  {g.group}
                </text>
                {g.items.map((it, k) => {
                  const y = g.top + 18 + k * 24;
                  return (
                    <g key={it.label}>
                      <text x={PAD.l - 6} y={y + 13} textAnchor="end" fontSize="11" fill={C.soft}>
                        {it.label}
                      </text>
                      {it.you ? (
                        <text x={PAD.l + 4} y={y + 13} fontSize="11" fill={it.colour} fontWeight={600}>
                          {it.value === 100 ? "Permissible" : "Not permissible"}
                        </text>
                      ) : (
                        <>
                          <rect x={PAD.l} y={y + 2} width={bx(it.value ?? 0) - PAD.l} height="16" rx="3" fill={it.colour} />
                          <text x={bx(it.value ?? 0) + 4} y={y + 14} fontSize="11" fill="currentColor">
                            {it.value}%
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
          <p className="mt-2 text-sm">{pattern}</p>
          <div className="mt-3 rounded-lg border border-line p-3 text-sm">
            <p className="font-semibold">Proposed explanations for the difference</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              {EXPLANATIONS.map((e) => (
                <li key={e.name}>
                  <span className="font-medium text-foreground">{e.name}.</span> {e.text}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-muted">No explanation is accepted by everyone. Finding a principled difference is the trolley problem.</p>
          </div>
        </>
      )}
    </Frame>
  );
}
