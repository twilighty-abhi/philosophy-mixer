"use client";

import { useState } from "react";
import { C, Frame } from "../shared";

// Dates and details as given in this module's research brief.
type Ev = { y: number; to?: number; kind: "harm" | "rule" | "debate"; title: string; what: string; led: string };

const EVENTS: Ev[] = [
  { y: 1920, kind: "harm", title: "1920: Little Albert", what: "Watson and Rayner deliberately frightened an infant to condition a fear. The fear was not removed, and there was no consent process of the modern kind.", led: "Still taught as a case of why participants, especially children, need protection." },
  { y: 1932, to: 1972, kind: "harm", title: "1932 to 1972: Tuskegee", what: "The US Public Health Service followed 600 African American men in Alabama, 399 with syphilis and 201 without as controls. They were not told their diagnosis accurately and were not offered treatment, even after penicillin became standard.", led: "It ended in 1972 after an Associated Press story. A $10 million settlement followed in 1974. It is cited as part of the background to the National Research Act." },
  { y: 1947, kind: "rule", title: "1947: Nuremberg Code", what: "Written in the August 1947 verdict of the trial of Nazi doctors who had experimented on prisoners.", led: "Its first principle: the voluntary consent of the participant is essential. It also required avoiding unnecessary suffering and letting participants withdraw." },
  { y: 1963, kind: "debate", title: "1963: Milgram's obedience study", what: "Participants believed they were giving stronger and stronger shocks to another person. 26 of 40 men went to the maximum 450 volts. Many showed visible distress.", led: "A lasting debate about deception and stress in psychology experiments." },
  { y: 1964, kind: "rule", title: "1964: Declaration of Helsinki", what: "Issued by the World Medical Association in June 1964.", led: "Ethical principles for medical research on humans, revised many times since." },
  { y: 1964.6, kind: "debate", title: "1964: Baumrind's critique", what: "Baumrind criticised Milgram's study for the harm to participants and the lack of adequate protection. Milgram published a reply the same year.", led: "The exchange is still a standard starting point for arguing about Milgram." },
  { y: 1966, kind: "harm", title: "1966: Beecher's 22 examples", what: "Beecher, a Harvard anaesthetist, published 22 examples of ethically problematic studies in the New England Journal of Medicine on 16 June 1966, without naming anyone.", led: "It showed the problem was not limited to a few villains: it was in mainstream research." },
  { y: 1974.5, kind: "rule", title: "1974: National Research Act", what: "Signed on 12 July 1974.", led: "It created the US National Commission for the Protection of Human Subjects, which wrote the Belmont Report." },
  { y: 1979, kind: "rule", title: "1979: Belmont Report", what: "Dated 18 April 1979, written by the National Commission.", led: "Three principles: respect for persons, beneficence and justice. Most modern review systems build on them." },
  { y: 2009, kind: "debate", title: "2009: Burger's partial replication", what: "Burger repeated part of Milgram's procedure with 70 adults, but stopped at 150 volts to protect participants.", led: "An example of redesigning a study so it can pass modern ethics review." },
];

const COL = { harm: C.bad, rule: C.good, debate: C.b };
const W = 640;
const H = 120;
const X0 = 1915;
const X1 = 2014;
const x = (y: number) => 20 + ((y - X0) / (X1 - X0)) * (W - 40);

export function EthicsTimeline() {
  const [pick, setPick] = useState(1);
  const [showLed, setShowLed] = useState(false);
  const e = EVENTS[pick];

  return (
    <Frame
      title="From abuses to rules: a timeline of research ethics"
      caption="Red: harmful research. Green: rules and codes. Orange: debates within psychology. Select an event, then reveal what came of it."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Timeline from 1920 to 2009 with ${EVENTS.length} events. Selected: ${e.title}.`}>
        <line x1={x(1918)} x2={x(2012)} y1={70} y2={70} stroke={C.soft} />
        {[1920, 1940, 1960, 1980, 2000].map((yr) => (
          <g key={yr}>
            <line x1={x(yr)} x2={x(yr)} y1={66} y2={74} stroke={C.soft} />
            <text x={x(yr)} y={92} textAnchor="middle" fontSize="11" fill={C.soft}>
              {yr}
            </text>
          </g>
        ))}
        {EVENTS.map((ev, i) =>
          ev.to ? (
            <rect
              key={i}
              x={x(ev.y)}
              y={40}
              width={x(ev.to) - x(ev.y)}
              height={10}
              rx={4}
              fill={COL[ev.kind]}
              opacity={pick === i ? 1 : 0.45}
              onClick={() => { setPick(i); setShowLed(false); }}
              className="cursor-pointer"
            />
          ) : (
            <circle
              key={i}
              cx={x(ev.y)}
              cy={i % 2 ? 58 : 82 - 12}
              r={pick === i ? 7 : 5}
              fill={COL[ev.kind]}
              opacity={pick === i ? 1 : 0.65}
              onClick={() => { setPick(i); setShowLed(false); }}
              className="cursor-pointer"
            />
          ),
        )}
      </svg>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {EVENTS.map((ev, i) => (
          <button
            key={ev.title}
            type="button"
            onClick={() => { setPick(i); setShowLed(false); }}
            aria-pressed={pick === i}
            className={`rounded-lg border px-2 py-1 text-xs ${pick === i ? "border-foreground" : "border-line"}`}
            style={{ borderLeft: `4px solid ${COL[ev.kind]}` }}
          >
            {ev.title}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
        <p className="font-semibold">{e.title}</p>
        <p className="mt-1">{e.what}</p>
        {showLed ? (
          <p className="mt-2"><strong>What came of it:</strong> {e.led}</p>
        ) : (
          <button type="button" className="mt-2 text-accent underline underline-offset-2" onClick={() => setShowLed(true)}>
            What came of it?
          </button>
        )}
      </div>
    </Frame>
  );
}
