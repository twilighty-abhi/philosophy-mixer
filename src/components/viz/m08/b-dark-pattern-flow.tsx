"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Look = "banner" | "timer" | "proof" | "primary" | "shame" | "field" | "check" | "required" | "price" | "small" | "info";
type Item = { id: string; look: Look; text: string; trap: boolean; family: string; how: string; resist: string };

// An invented sign-up flow for a made-up service. Families follow Gray and colleagues
// (2018), plus two types (countdown timers, social proof messages) from other taxonomies.
const SCREENS: { title: string; items: Item[] }[] = [
  {
    title: "Step 1 of 3: Your offer",
    items: [
      { id: "timer", look: "timer", text: "Offer ends in 09:59", trap: true, family: "Urgency: countdown timer (other taxonomies)", how: "A clock that pressures you to decide before you have read the terms. Mathur and colleagues found fake countdown timers on real shopping sites.", resist: "Reload the page or come back tomorrow. A real deadline will still be there; a fake one often resets." },
      { id: "proof", look: "proof", text: "1,284 people protected themselves in the last hour", trap: true, family: "Social proof message (other taxonomies)", how: "A claim about what others are doing, which you cannot check, used to make joining feel normal and urgent.", resist: "Ask whether the number could be verified. If not, give it no weight." },
      { id: "yes", look: "primary", text: "Yes, protect my identity", trap: false, family: "The main option", how: "A clear button for the main action. Making the main option visible is normal design.", resist: "Nothing to resist on its own. Look at how the other option is presented." },
      { id: "shame", look: "shame", text: "No thanks, I don't mind if my identity is stolen", trap: true, family: "Interface interference: confirmshaming", how: "The decline option is small, grey and worded to make you feel foolish or guilty for choosing it.", resist: "Read the small link out loud in neutral words (“No thanks”) and choose on the merits." },
    ],
  },
  {
    title: "Step 2 of 3: Your details",
    items: [
      { id: "email", look: "field", text: "Email address", trap: false, family: "Ordinary form field", how: "The service needs a way to contact you. Asking for it is normal.", resist: "Nothing to resist." },
      { id: "addon", look: "check", text: "Add Premium Monitoring for £4.99 a month", trap: true, family: "Sneaking: pre-ticked extra", how: "A paid extra that is already selected, so doing nothing means paying more.", resist: "Scan every tick box before you continue. Untick anything you did not choose." },
      { id: "contacts", look: "required", text: "Allow access to your contacts to continue", trap: true, family: "Forced action", how: "Something unrelated to the service is made a condition of going on.", resist: "Ask why this is needed. If it is unrelated, leave, or look for a way to skip it." },
    ],
  },
  {
    title: "Step 3 of 3: Confirm",
    items: [
      { id: "nag", look: "banner", text: "Reminder: you still haven't added Premium Monitoring!", trap: true, family: "Nagging", how: "Repeated interruptions that ask again for something you have already declined, until saying yes is easier than saying no.", resist: "Treat repetition as information about the seller, not about the product." },
      { id: "price", look: "price", text: "£1 for your first month", trap: true, family: "Sneaking: hidden cost", how: "The headline price is the trial price. The real monthly price is in small grey text.", resist: "Find the price you will pay in month two before you enter card details." },
      { id: "cancel", look: "small", text: "To cancel, call us Monday to Friday, 9 to 11 a.m.", trap: true, family: "Obstruction", how: "Signing up takes one click; leaving takes a phone call in a two-hour window.", resist: "Check how to cancel before you sign up. If leaving is much harder than joining, that tells you how the service treats customers." },
      { id: "secure", look: "info", text: "Card payments are processed by your bank's secure page.", trap: false, family: "Plain information", how: "A factual statement about payment.", resist: "Nothing to resist, though you can check that it is true." },
    ],
  },
];

const ALL = SCREENS.flatMap((s) => s.items);
const TRAPS = ALL.filter((i) => i.trap).length;

function Spot({ item, on, onPick }: { item: Item; on: boolean; onPick: (id: string) => void }) {
  const ring = on ? { borderColor: item.trap ? C.b : C.good, borderWidth: 2 } : undefined;
  const base = `block w-full rounded-md border text-left ${on ? "" : "border-transparent hover:border-line"}`;
  const inner = (() => {
    switch (item.look) {
      case "timer":
        return <span className="font-mono text-sm" style={{ color: C.bad }}>{item.text}</span>;
      case "proof":
        return <span className="text-sm font-semibold" style={{ color: C.b }}>{item.text}</span>;
      case "primary":
        return <span className="block rounded-md bg-foreground px-4 py-3 text-center font-semibold text-background">{item.text}</span>;
      case "shame":
        return <span className="block text-center text-[11px] text-muted underline">{item.text}</span>;
      case "field":
        return (
          <span className="block text-sm">
            {item.text}
            <span className="mt-1 block rounded border border-line px-2 py-1 text-muted">you@example.com</span>
          </span>
        );
      case "check":
        return (
          <span className="flex items-center gap-2 text-sm">
            <span aria-hidden className="inline-flex h-4 w-4 items-center justify-center rounded-sm bg-foreground text-[10px] text-background">✓</span>
            {item.text}
          </span>
        );
      case "required":
        return (
          <span className="flex items-center gap-2 text-sm">
            <span aria-hidden className="inline-block h-4 w-4 rounded-sm border border-line" />
            {item.text} <span style={{ color: C.bad }}>*required</span>
          </span>
        );
      case "banner":
        return <span className="block rounded-md px-3 py-2 text-sm font-semibold" style={{ background: "color-mix(in oklab, #e07b39 18%, transparent)" }}>{item.text}</span>;
      case "price":
        return (
          <span className="block">
            <span className="text-2xl font-semibold">{item.text}</span>
            <span className="block text-[10px] text-muted opacity-70">then £29.99 a month, billed automatically until cancelled</span>
          </span>
        );
      case "small":
        return <span className="text-[11px] text-muted">{item.text}</span>;
      case "info":
        return <span className="text-xs text-muted">{item.text}</span>;
    }
  })();
  return (
    <button type="button" aria-pressed={on} aria-label={`${item.text}. ${on ? (item.trap ? "Marked: a dark pattern." : "Marked: not a dark pattern.") : "Click to inspect."}`} onClick={() => onPick(item.id)} className={`${base} p-1.5`} style={ring}>
      {inner}
    </button>
  );
}

const RESULT = [
  { label: "Control (neutral offer)", v: 11.3, c: C.a },
  { label: "Mild dark patterns", v: 25.8, c: C.b },
  { label: "Aggressive dark patterns", v: 41.9, c: C.bad },
];

export function DarkPatternSignupAudit() {
  const [screen, setScreen] = useState(0);
  const [found, setFound] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const hits = found.filter((f) => ALL.find((i) => i.id === f)?.trap).length;
  const cur = open ? ALL.find((i) => i.id === open) : undefined;
  const pick = (id: string) => {
    setOpen(id);
    setFound((f) => (f.includes(id) ? f : [...f, id]));
  };
  const W = 560;
  const x = (v: number) => 190 + (v / 50) * (W - 250);

  return (
    <Frame
      title="Audit a sign-up flow for dark patterns"
      caption="An invented three-screen sign-up for a made-up identity protection service. Click every element you think is designed to steer you against your interests. The acceptance rates at the end are real figures from Luguri and Strahilevitz (2021), study 1."
    >
      <div className="flex flex-wrap gap-2">
        {SCREENS.map((s, i) => (
          <Pill key={s.title} active={screen === i && !showResult} onClick={() => { setScreen(i); setShowResult(false); }}>
            Screen {i + 1}
          </Pill>
        ))}
        <Pill active={showResult} onClick={() => setShowResult(true)}>
          Do they work?
        </Pill>
      </div>

      {!showResult ? (
        <>
          <div role="group" aria-label={`Mock sign-up, ${SCREENS[screen].title}. ${hits} of ${TRAPS} dark patterns found so far.`} className="mx-auto mt-3 max-w-sm space-y-2 rounded-xl border border-line p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{SCREENS[screen].title}</p>
            {SCREENS[screen].items.map((it) => (
              <Spot key={it.id} item={it} on={found.includes(it.id)} onPick={pick} />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p aria-live="polite">
              Dark patterns found: <strong className="tabular-nums">{hits} of {TRAPS}</strong>
            </p>
            <div className="flex gap-3">
              <button type="button" className="rounded-md border border-line px-3 py-1 disabled:opacity-40" disabled={screen === 0} onClick={() => setScreen((s) => s - 1)}>
                Previous screen
              </button>
              <button type="button" className="rounded-md border border-line px-3 py-1" onClick={() => (screen < SCREENS.length - 1 ? setScreen((s) => s + 1) : setShowResult(true))}>
                {screen < SCREENS.length - 1 ? "Next screen" : "See the evidence"}
              </button>
            </div>
          </div>
          {cur && (
            <div className="mt-3 rounded-md border p-3 text-sm" style={{ borderColor: cur.trap ? C.b : C.good }}>
              <p className="font-semibold" style={{ color: cur.trap ? C.b : C.good }}>
                {cur.trap ? `Dark pattern: ${cur.family}` : `Not a dark pattern: ${cur.family}`}
              </p>
              <p className="mt-1">{cur.how}</p>
              <p className="mt-1">
                <span className="text-muted">Resist: </span>
                {cur.resist}
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-3">
          <p className="text-sm font-semibold">Share of people who accepted a paid identity-theft protection plan</p>
          <svg viewBox={`0 0 ${W} 120`} className="mt-2 w-full" role="img" aria-label="Luguri and Strahilevitz study 1: 11.3% accepted in the control group, 25.8% with mild dark patterns, 41.9% with aggressive dark patterns.">
            {[0, 10, 20, 30, 40, 50].map((g) => (
              <g key={g}>
                <line x1={x(g)} x2={x(g)} y1={0} y2={100} stroke={C.grid} />
                <text x={x(g)} y={115} textAnchor="middle" fontSize="11" fill={C.soft}>
                  {g}%
                </text>
              </g>
            ))}
            {RESULT.map((r, i) => (
              <g key={r.label}>
                <text x={180} y={20 + i * 32} textAnchor="end" fontSize="12" fill="currentColor">
                  {r.label}
                </text>
                <rect x={x(0)} y={6 + i * 32} width={x(r.v) - x(0)} height={20} rx="3" fill={r.c} />
                <text x={x(r.v) + 6} y={20 + i * 32} fontSize="12" fill="currentColor">
                  {r.v}%
                </text>
              </g>
            ))}
          </svg>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li>Final sample of 1,963 people. Counting those who dropped out as declining, the aggressive figure falls to 37.2%.</li>
            <li>Aggressive patterns caused a strong backlash; mild ones did not.</li>
            <li>Less-educated participants were more susceptible to the mild patterns.</li>
          </ul>
          <p className="mt-2 text-sm">
            You found <strong>{hits} of {TRAPS}</strong> patterns in the mock flow.
          </p>
        </div>
      )}
    </Frame>
  );
}
