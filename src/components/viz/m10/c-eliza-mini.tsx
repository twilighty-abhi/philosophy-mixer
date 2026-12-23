"use client";

import { useState } from "react";
import { Frame } from "../shared";

// A tiny pattern matcher written for this course in the spirit of ELIZA. It is not
// Weizenbaum's program. Every reply comes from the rules below, which it shows.
const SWAP: Record<string, string> = {
  i: "you",
  me: "you",
  my: "your",
  am: "are",
  "i'm": "you're",
  mine: "yours",
  myself: "yourself",
  you: "I",
  your: "my",
};

function reflect(s: string) {
  return s
    .toLowerCase()
    .replace(/[.!?]+$/, "")
    .split(/\s+/)
    .map((w) => SWAP[w] ?? w)
    .join(" ");
}

type Rule = { name: string; re: RegExp; reply: (m: RegExpMatchArray) => string };

const RULES: Rule[] = [
  { name: "I feel ...", re: /\bi feel (.+)/i, reply: (m) => `Why do you feel ${reflect(m[1])}?` },
  { name: "I am ...", re: /\bi(?: am|'m) (.+)/i, reply: (m) => `How long have you been ${reflect(m[1])}?` },
  { name: "my mother / father / family", re: /\bmy (mother|father|mum|dad|sister|brother|family)\b/i, reply: (m) => `Tell me more about your ${m[1].toLowerCase()}.` },
  { name: "because ...", re: /\bbecause\b/i, reply: () => "Is that the real reason?" },
  { name: "I want ...", re: /\bi want (.+)/i, reply: (m) => `What would it mean to you if you got ${reflect(m[1])}?` },
  { name: "you ...", re: /\byou\b/i, reply: () => "We were talking about you, not me." },
  { name: "always / never", re: /\b(always|never)\b/i, reply: () => "Can you think of a specific example?" },
];

const FALLBACK = ["Please go on.", "I see. And how does that make you feel?", "Tell me more."];

type Line = { who: "you" | "bot"; text: string; rule?: string };

export function ElizaMini() {
  const [input, setInput] = useState("");
  const [log, setLog] = useState<Line[]>([{ who: "bot", text: "Hello. What is on your mind today?" }]);
  const [n, setN] = useState(0);
  const [showRules, setShowRules] = useState(false);

  function send() {
    const text = input.trim();
    if (!text) return;
    const rule = RULES.find((r) => r.re.test(text));
    const m = rule ? text.match(rule.re)! : null;
    const reply = rule && m ? rule.reply(m) : FALLBACK[n % FALLBACK.length];
    setLog((l) => [...l, { who: "you", text }, { who: "bot", text: reply, rule: rule ? rule.name : "no match: stock phrase" }]);
    setN((k) => k + 1);
    setInput("");
  }

  return (
    <Frame
      title="Talk to it: a seven-rule chatbot"
      caption="A scripted toy written for this course in the spirit of ELIZA, not Weizenbaum's program and not an AI. It has no memory and no understanding: it matches a few word patterns and echoes your words back. Try 'I feel tired', 'My mother worries' or 'You are a machine'."
    >
      <ol className="max-h-72 space-y-2 overflow-y-auto" aria-live="polite">
        {log.map((l, i) => (
          <li
            key={i}
            className={`max-w-[85%] rounded-lg border border-line px-3 py-2 text-sm ${l.who === "you" ? "ml-auto text-right" : ""}`}
          >
            <span className="mr-2 text-xs font-semibold uppercase tracking-wide text-muted">{l.who === "you" ? "You" : "Bot"}</span>
            {l.text}
            {showRules && l.rule && <span className="mt-1 block text-xs text-muted">Rule used: {l.rule}</span>}
          </li>
        ))}
      </ol>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <label className="sr-only" htmlFor="eliza-mini-input">
          Your message
        </label>
        <input
          id="eliza-mini-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-w-0 flex-1 rounded-md border border-line bg-transparent px-3 py-1 text-sm"
          placeholder="Type a sentence about yourself"
          maxLength={200}
        />
        <button type="submit" className="rounded-md border border-line px-3 py-1 text-sm">
          Send
        </button>
      </form>
      <div className="mt-2 flex flex-wrap gap-3 text-sm">
        <button type="button" className="text-accent underline underline-offset-2" onClick={() => setShowRules((s) => !s)}>
          {showRules ? "Hide the rules behind each reply" : "Reveal the rules behind each reply"}
        </button>
        <button
          type="button"
          className="text-accent underline underline-offset-2"
          onClick={() => {
            setLog([{ who: "bot", text: "Hello. What is on your mind today?" }]);
            setN(0);
          }}
        >
          Start again
        </button>
      </div>
    </Frame>
  );
}
