"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Verdict = "undercut" | "contested" | "open";

// Each popular claim about the Stanford prison experiment, set against what later work reports.
// Every statement here comes from the lesson's research brief.
const CLAIMS: { id: string; story: string; evidence: string; source: string; verdict: Verdict }[] = [
  {
    id: "spontaneous",
    story: "The guards became cruel on their own, just from being given the role.",
    evidence:
      "Archival work reports that the guards received precise instructions on how to treat prisoners, and that Zimbardo acted as the prison's superintendent, guiding them.",
    source: "Le Texier 2019 (archives and interviews with 15 participants)",
    verdict: "undercut",
  },
  {
    id: "naive",
    story: "Participants had no idea what the researchers expected.",
    evidence:
      "When 150 students were given only the recruitment advert and a description of the procedure, 81% guessed the hypothesis and 90% predicted the guards would be oppressive or hostile.",
    source: "Banuazizi and Movahedi 1975, as summarised by Le Texier 2019",
    verdict: "undercut",
  },
  {
    id: "immersed",
    story: "Everyone was swept up and lost themselves in their roles.",
    evidence: "Le Texier reports that participants were almost never fully immersed in their roles.",
    source: "Le Texier 2019",
    verdict: "contested",
  },
  {
    id: "ordinary",
    story: "These were ordinary young men; any of us would do the same.",
    evidence:
      "People who answered an advert mentioning prison life scored higher on aggressiveness, authoritarianism, Machiavellianism, narcissism and social dominance, and lower on empathy and altruism, than people answering the same advert without those words. The authors say what this means for the original study is conjecture.",
    source: "Carnahan and McFarland 2007 (one study)",
    verdict: "open",
  },
  {
    id: "breakdown",
    story: "Prisoners suffered genuine breakdowns; half had to be released.",
    evidence:
      "Le Texier argues the best-known prisoner, 8612, had planned to act distressed to get out, and that only 2 of 11 prisoners showed real signs of breakdown. Zimbardo rejects the claim that the breakdown was faked.",
    source: "Le Texier 2019; disputed by Zimbardo",
    verdict: "contested",
  },
  {
    id: "universal",
    story: "Put people in guard and prisoner roles and tyranny follows.",
    evidence:
      "In the BBC Prison Study, where researchers took no leadership role, guards did not identify with their role and were overcome by the prisoners, who set up a commune. Only when that failed did a group push for a harsh hierarchy.",
    source: "Reicher and Haslam 2006 (one study, 8 days)",
    verdict: "undercut",
  },
];

const VERDICT: Record<Verdict, { label: string; colour: string }> = {
  undercut: { label: "Story undercut", colour: C.bad },
  contested: { label: "Disputed claim", colour: C.b },
  open: { label: "Suggestive, not settled", colour: C.a },
};

export function SpeClaimsBoard() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<"all" | Verdict>("all");
  const revealed = CLAIMS.filter((c) => open[c.id]).length;
  const shown = CLAIMS.filter((c) => filter === "all" || (open[c.id] && c.verdict === filter));

  const W = 640;
  const H = 34;
  const seg = (W - 4) / CLAIMS.length;

  return (
    <Frame
      title="Check the story: six claims about the Stanford prison experiment"
      caption="Each card pairs a claim from the popular story with what later research and archive work report. The verdict tags are this course's summary of the brief, not a formal rating. Several critiques are single studies or one researcher's reading of the archives, and Zimbardo disputes parts of them."
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">Show:</span>
        <Pill active={filter === "all"} onClick={() => setFilter("all")}>
          All claims
        </Pill>
        {(Object.keys(VERDICT) as Verdict[]).map((v) => (
          <Pill key={v} active={filter === v} onClick={() => setFilter(v)}>
            {VERDICT[v].label}
          </Pill>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full"
        role="img"
        aria-label={`${revealed} of ${CLAIMS.length} claims checked. ${CLAIMS.filter((c) => open[c.id])
          .map((c) => VERDICT[c.verdict].label)
          .join(", ")}`}
      >
        {CLAIMS.map((c, i) => (
          <rect
            key={c.id}
            x={2 + i * seg}
            y={4}
            width={seg - 4}
            height={H - 8}
            rx="4"
            fill={open[c.id] ? VERDICT[c.verdict].colour : "none"}
            stroke={open[c.id] ? VERDICT[c.verdict].colour : C.soft}
            strokeDasharray={open[c.id] ? undefined : "4 3"}
          />
        ))}
      </svg>
      <p className="mt-1 text-sm text-muted">
        {revealed === 0 ? "Click a claim to see what the evidence says." : `${revealed} of ${CLAIMS.length} claims checked.`}
      </p>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {shown.map((c) => {
          const isOpen = !!open[c.id];
          const v = VERDICT[c.verdict];
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => ({ ...o, [c.id]: !o[c.id] }))}
                className="h-full w-full rounded-lg border border-line p-3 text-left text-sm hover:border-foreground/40"
                style={isOpen ? { borderColor: v.colour } : undefined}
              >
                <span className="block text-xs uppercase tracking-wide text-muted">The story</span>
                <span className="mt-1 block font-medium">{c.story}</span>
                {isOpen ? (
                  <>
                    <span className="mt-3 block text-xs uppercase tracking-wide" style={{ color: v.colour }}>
                      {v.label}
                    </span>
                    <span className="mt-1 block">{c.evidence}</span>
                    <span className="mt-2 block text-xs text-muted">{c.source}</span>
                  </>
                ) : (
                  <span className="mt-3 block text-xs text-accent">Show the evidence</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className="mt-3 text-sm text-muted">No checked claims with this verdict yet. Open some cards first.</p>}
    </Frame>
  );
}
