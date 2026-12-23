"use client";

import { useState } from "react";
import { C, Frame } from "../shared";
import { MODULES } from "./b-connections-data";
import { PROMPTS } from "./b-prompts-data";

// The essay planning template from the w4-l2 brief: thesis, three evidence cards (claim, citation,
// badge, limit), counter-argument and reply, and what would change your mind. It checks the plan
// against the brief's criteria and shows a rough evidence-strength gauge. The gauge weights are a
// teaching device chosen for this tool, not a published scoring system.

const BADGES = ["choose", "replicated", "mixed", "not-tested", "disputed", "failed"] as const;
type Badge = (typeof BADGES)[number];
const WEIGHT: Record<Badge, number | null> = { choose: null, replicated: 1, mixed: 0.6, "not-tested": 0.45, disputed: 0.3, failed: 0 };
const BADGE_COLOUR: Record<Badge, string> = { choose: C.soft, replicated: C.good, mixed: C.b, "not-tested": C.a, disputed: C.b, failed: C.bad };

type Card = { claim: string; cite: string; mod: number | null; badge: Badge; limit: string };
const blank = (): Card => ({ claim: "", cite: "", mod: null, badge: "choose", limit: "" });

const field = "w-full rounded-md border border-line bg-transparent px-2 py-1";

export function EssayPlanner() {
  const [prompt, setPrompt] = useState(9);
  const [thesis, setThesis] = useState("");
  const [cards, setCards] = useState<Card[]>([blank(), blank(), blank()]);
  const [counter, setCounter] = useState("");
  const [reply, setReply] = useState("");
  const [change, setChange] = useState("");
  const [copied, setCopied] = useState(false);

  const setCard = (i: number, patch: Partial<Card>) => setCards((c) => c.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  const filled = cards.filter((c) => c.claim.trim());
  const mods = new Set(filled.map((c) => c.mod).filter((m) => m !== null));
  const weights = filled.map((c) => WEIGHT[c.badge]).filter((v): v is number => v !== null);
  const strength = weights.length ? weights.reduce((a, b) => a + b, 0) / weights.length : null;
  const sentences = thesis.trim() ? thesis.trim().split(/[.!?](\s|$)/).filter((s) => s && s.trim()).length : 0;

  const issues: string[] = [];
  if (!thesis.trim()) issues.push("Write a thesis: one clear, arguable sentence.");
  else if (sentences > 1) issues.push("Your thesis is more than one sentence. Can you say it in one?");
  if (filled.length < 3) issues.push(`Fill in ${3 - filled.length} more evidence card${3 - filled.length === 1 ? "" : "s"}.`);
  if (mods.size < 3) issues.push(`Your evidence comes from ${mods.size} module${mods.size === 1 ? "" : "s"}. A synthesis needs at least three.`);
  filled.forEach((c, i) => {
    if (!c.limit.trim()) issues.push(`Card ${i + 1} has no limit. If you cannot write one, you do not yet understand the claim.`);
    if (c.badge === "choose") issues.push(`Card ${i + 1} has no badge. Check the study's lesson card or the replication library.`);
    if (c.badge === "failed" || c.badge === "disputed") issues.push(`Card ${i + 1} rests on a ${c.badge} finding. Say so in the essay, and do not let the thesis depend on it alone.`);
  });
  if (!counter.trim()) issues.push("State the strongest counter-argument, not the weakest.");
  else if (!reply.trim()) issues.push("Reply to the counter-argument.");
  if (!change.trim()) issues.push("Say what evidence would change your mind.");

  async function copy() {
    const lines = [
      `Prompt: ${PROMPTS[prompt].q}`,
      `Thesis: ${thesis}`,
      "",
      ...cards.flatMap((c, i) => [
        `Evidence ${i + 1}: ${c.claim}`,
        `  Source: ${c.cite} | Module: ${c.mod ?? "-"} | Badge: ${c.badge} | Limit: ${c.limit}`,
      ]),
      "",
      `Counter-argument: ${counter}`,
      `Reply: ${reply}`,
      `What would change my mind: ${change}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Frame
      title="Plan it: an essay on one page"
      caption="The strength gauge is a rough teaching device: replicated findings count most and failed ones count for nothing. It is not a published score, and a strong essay can use weak evidence honestly. Nothing is saved when you leave the page, so copy the plan into your journal."
    >
      <label className="block text-sm">
        <span className="text-muted">Prompt</span>
        <select value={prompt} onChange={(e) => setPrompt(Number(e.target.value))} className={`mt-1 ${field}`}>
          {PROMPTS.map((p, i) => (
            <option key={i} value={i}>
              {i + 1}. {p.q}
            </option>
          ))}
        </select>
      </label>
      <p className="mt-1 text-xs text-muted">
        {PROMPTS[prompt].modules}. Tension: {PROMPTS[prompt].tension}
      </p>

      <label className="mt-3 block text-sm">
        <span className="text-muted">Thesis (one sentence)</span>
        <input type="text" value={thesis} onChange={(e) => setThesis(e.target.value)} className={`mt-1 ${field}`} placeholder="For example: habit helps self-change more than willpower does, but only for stable, repeated behaviours" />
      </label>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {cards.map((c, i) => (
          <fieldset key={i} className="rounded-lg border border-line p-2 text-sm">
            <legend className="px-1 font-medium">Evidence {i + 1}</legend>
            <input type="text" aria-label={`Evidence ${i + 1}: claim`} placeholder="Claim" value={c.claim} onChange={(e) => setCard(i, { claim: e.target.value })} className={field} />
            <input type="text" aria-label={`Evidence ${i + 1}: citation`} placeholder="Citation (author, year)" value={c.cite} onChange={(e) => setCard(i, { cite: e.target.value })} className={`mt-1 ${field}`} />
            <select aria-label={`Evidence ${i + 1}: module`} value={c.mod ?? ""} onChange={(e) => setCard(i, { mod: e.target.value === "" ? null : Number(e.target.value) })} className={`mt-1 ${field}`}>
              <option value="">Module</option>
              {MODULES.map((m) => (
                <option key={m.n} value={m.n}>
                  {m.n}. {m.name}
                </option>
              ))}
            </select>
            <select aria-label={`Evidence ${i + 1}: badge`} value={c.badge} onChange={(e) => setCard(i, { badge: e.target.value as Badge })} className={`mt-1 ${field}`} style={{ color: c.badge === "choose" ? undefined : BADGE_COLOUR[c.badge] }}>
              {BADGES.map((b) => (
                <option key={b} value={b}>
                  {b === "choose" ? "Evidence badge" : b}
                </option>
              ))}
            </select>
            <input type="text" aria-label={`Evidence ${i + 1}: limit`} placeholder="Limit (sample, setting, alternative)" value={c.limit} onChange={(e) => setCard(i, { limit: e.target.value })} className={`mt-1 ${field}`} style={{ borderColor: c.claim.trim() && !c.limit.trim() ? C.bad : undefined }} />
          </fieldset>
        ))}
      </div>

      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <label className="block">
          <span className="text-muted">Strongest counter-argument</span>
          <textarea value={counter} onChange={(e) => setCounter(e.target.value)} rows={2} className={`mt-1 ${field}`} />
        </label>
        <label className="block">
          <span className="text-muted">Your reply</span>
          <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={2} className={`mt-1 ${field}`} />
        </label>
      </div>
      <label className="mt-2 block text-sm">
        <span className="text-muted">What evidence would change your mind?</span>
        <input type="text" value={change} onChange={(e) => setChange(e.target.value)} className={`mt-1 ${field}`} />
      </label>

      <div className="mt-4 text-sm">
        <p className="font-medium">Evidence strength</p>
        <svg viewBox="0 0 400 34" className="mt-1 w-full max-w-md" role="img" aria-label={strength === null ? "Evidence strength: no badged cards yet." : `Evidence strength gauge at ${Math.round(strength * 100)} out of 100, from ${weights.length} badged cards.`}>
          <rect x={0} y={8} width={400} height={16} rx={8} fill={C.grid} />
          {strength !== null && <rect x={0} y={8} width={400 * strength} height={16} rx={8} fill={strength >= 0.7 ? C.good : strength >= 0.4 ? C.b : C.bad} />}
        </svg>
        <p className="text-muted">
          {strength === null ? "Add badges to your evidence cards to see the gauge." : `${Math.round(strength * 100)} out of 100 from ${weights.length} badged card${weights.length === 1 ? "" : "s"}.`}
        </p>
      </div>

      <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        {issues.length === 0 ? (
          <p style={{ color: C.good }}>The plan covers every part of the template. Now check that each claim matches the strength of its evidence.</p>
        ) : (
          <>
            <p className="font-medium">Still to do ({issues.length})</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {issues.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      <button type="button" onClick={copy} className="mt-3 text-sm text-accent underline underline-offset-2">
        {copied ? "Copied" : "Copy plan as text"}
      </button>
    </Frame>
  );
}
