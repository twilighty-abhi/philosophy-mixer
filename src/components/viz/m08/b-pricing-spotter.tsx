"use client";

import { useState, type ReactNode } from "react";
import { C, Frame } from "../shared";

type Spot = {
  id: string;
  trick: boolean;
  name: string;
  what: string;
  evidence: string;
  resist: string;
};

// A made-up pricing page. Prices and plan names are invented for the exercise.
// The evidence lines summarise the research brief for this lesson.
const SPOTS: Record<string, Spot> = {
  banner: {
    id: "banner",
    trick: true,
    name: "Zero price",
    what: "“Free” pulls harder than a merely low price. The free month gets you in before you have weighed the monthly cost.",
    evidence: "One paper (Shampanier, Mazar and Ariely 2007) found choices shifted disproportionately when a price fell to zero, probably through an emotional pull. No replication was found.",
    resist: "Price the plan as if the free month did not exist, and set a reminder before it ends.",
  },
  max: {
    id: "max",
    trick: true,
    name: "High anchor",
    what: "A very expensive option shown first makes everything after it look cheap by comparison, like the very expensive wine at the top of a menu.",
    evidence: "Anchoring on estimates is one of the best replicated effects in the field. Anchoring of what people will pay for ordinary goods is weaker and disputed (Fudenberg, Levine and Maniadis 2012).",
    resist: "Decide what you would pay before you look at the page, and compare with other services, not with this page's top plan.",
  },
  strike: {
    id: "strike",
    trick: true,
    name: "Reference price",
    what: "The crossed-out £30 sets a reference point, so £15 feels like a saving even if £30 was never a real price. The “Most popular” badge adds social proof (week 1) on top.",
    evidence: "This is anchoring applied to prices. Whether the saving is real depends on whether the reference price was ever genuine.",
    resist: "Ignore the crossed-out number. Ask what this plan is worth to you, and what rivals charge.",
  },
  lite: {
    id: "lite",
    trick: true,
    name: "Decoy",
    what: "Premium Lite costs almost as much as Premium but offers far less. Nobody is meant to buy it. It exists to make Premium look like a bargain.",
    evidence: "Mixed. Huber, Payne and Puto (1982) found the effect; 19 studies with experienced, non-numerical attributes found none (Frederick, Lee and Baskin 2014). Those failures used non-numerical attributes, so they say less about number tables like this one.",
    resist: "Delete the option nobody would choose, then decide between what is left.",
  },
  basic: {
    id: "basic",
    trick: false,
    name: "A plain option",
    what: "Basic is cheaper and smaller, with no hidden twist. Not every option on a page is a trick.",
    evidence: "Nothing to rate.",
    resist: "If it covers what you need, it may simply be the right choice.",
  },
  cancel: {
    id: "cancel",
    trick: false,
    name: "Plain information",
    what: "A clear statement of the cancellation terms. Useful information, not a persuasion device.",
    evidence: "Nothing to rate.",
    resist: "Check that it is true: can you actually cancel as easily as you signed up?",
  },
};

const TRICKS = Object.values(SPOTS).filter((s) => s.trick).length;

function Hot({ id, found, onPick, className, children }: { id: string; found: string[]; onPick: (id: string) => void; className: string; children: ReactNode }) {
  const on = found.includes(id);
  return (
    <button
      type="button"
      onClick={() => onPick(id)}
      aria-pressed={on}
      className={`rounded-lg border ${on ? "" : "border-line hover:border-foreground/40"} ${className}`}
      style={on ? { borderColor: SPOTS[id].trick ? C.b : C.good, borderWidth: 2 } : undefined}
    >
      {children}
    </button>
  );
}

function PlanBody({ name, price, was, storage, badge }: { name: string; price: string; was?: string; storage: string; badge?: string }) {
  return (
    <>
      {badge && <span className="mb-1 rounded-full bg-foreground px-2 text-xs text-background">{badge}</span>}
      <span className="font-semibold">{name}</span>
      <span className="mt-1 text-lg tabular-nums">
        {was && <s className="mr-2 text-sm text-muted">{was}</s>}
        {price}
        <span className="text-xs text-muted"> / month</span>
      </span>
      <span className="text-sm text-muted">{storage} storage</span>
    </>
  );
}

export function PricingTrickSpotter() {
  const [found, setFound] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const hits = found.filter((f) => SPOTS[f].trick).length;
  const cur = open ? SPOTS[open] : null;

  const pick = (id: string) => {
    setOpen(id);
    setFound((f) => (f.includes(id) ? f : [...f, id]));
  };

  return (
    <Frame
      title="Spot the tricks on a pricing page"
      caption="An invented pricing page for a made-up storage service. Click anything you think is designed to steer you. There are four persuasion devices and two innocent elements."
    >
      <div role="group" aria-label={`Mock pricing page. ${hits} of ${TRICKS} devices found.`} className="rounded-lg border border-line p-3">
        <Hot id="banner" found={found} onPick={pick} className="w-full px-3 py-2 text-center text-sm font-semibold">
          Start today: your first month is FREE
        </Hot>
        <div className="mt-3 grid gap-2 sm:grid-cols-4">
          <Hot id="max" found={found} onPick={pick} className="flex flex-col items-start p-3 text-left">
            <PlanBody name="Business Max" price="£60" storage="5 TB" />
          </Hot>
          <Hot id="strike" found={found} onPick={pick} className="flex flex-col items-start p-3 text-left">
            <PlanBody name="Premium" price="£15" was="£30" storage="1 TB" badge="Most popular" />
          </Hot>
          <Hot id="lite" found={found} onPick={pick} className="flex flex-col items-start p-3 text-left">
            <PlanBody name="Premium Lite" price="£14" storage="200 GB" />
          </Hot>
          <Hot id="basic" found={found} onPick={pick} className="flex flex-col items-start p-3 text-left">
            <PlanBody name="Basic" price="£5" storage="50 GB" />
          </Hot>
        </div>
        <Hot id="cancel" found={found} onPick={pick} className="mt-3 px-2 py-1 text-xs">
          Cancel online at any time from your account page.
        </Hot>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p aria-live="polite">
          Devices found: <strong className="tabular-nums">{hits} of {TRICKS}</strong>
          {found.length - hits > 0 && <span className="text-muted"> · {found.length - hits} innocent element(s) checked</span>}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setFound(Object.keys(SPOTS));
              setOpen(null);
            }}
          >
            Reveal all
          </button>
          <button
            type="button"
            className="text-accent underline underline-offset-2"
            onClick={() => {
              setFound([]);
              setOpen(null);
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {cur && (
        <div className="mt-3 rounded-md border p-3 text-sm" style={{ borderColor: cur.trick ? C.b : C.good }}>
          <p className="font-semibold" style={{ color: cur.trick ? C.b : C.good }}>
            {cur.trick ? `Device: ${cur.name}` : `Not a device: ${cur.name}`}
          </p>
          <p className="mt-1">{cur.what}</p>
          <p className="mt-1">
            <span className="text-muted">Evidence: </span>
            {cur.evidence}
          </p>
          <p className="mt-1">
            <span className="text-muted">Resist: </span>
            {cur.resist}
          </p>
        </div>
      )}
      {!cur && found.length === Object.keys(SPOTS).length && (
        <ul className="mt-3 space-y-1 text-sm">
          {Object.values(SPOTS).map((s) => (
            <li key={s.id}>
              <strong style={{ color: s.trick ? C.b : C.good }}>{s.name}:</strong> {s.what}
            </li>
          ))}
        </ul>
      )}
    </Frame>
  );
}
