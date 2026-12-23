"use client";

import { useState } from "react";
import { C, Frame, Pill } from "../shared";

type Kind = "test" | "depol" | "train" | "paired";
type Event = { id: number; kind: Kind; glu: boolean; depol: boolean; open: boolean; added: number };

const START = 4;
const MAX = 12;
const ADD = 2;

const LABEL: Record<Kind, string> = {
  test: "Test pulse",
  depol: "Depolarise the cell only",
  train: "Fast train of pulses",
  paired: "Weak pulse while the cell is depolarised",
};

const EXPLAIN: Record<Kind, string> = {
  test: "Glutamate was released, so the AMPA receptors opened and the cell gave a response. But the receiving cell was not already depolarised, so the NMDA receptor stayed shut. No lasting change.",
  depol: "The receiving cell was depolarised, but no glutamate arrived. The NMDA receptor needs both, so it stayed shut. No lasting change.",
  train: "The fast train released glutamate again and again and also depolarised the receiving cell. With both signals present, the NMDA receptor opened, calcium flowed in, and more AMPA receptors were added.",
  paired: "Glutamate arrived while the cell was already depolarised. Both conditions were met, so the NMDA receptor opened, calcium flowed in, and more AMPA receptors were added.",
};

const W = 400;
const H = 250;
const MEM = 150; // y of the receiving membrane

export function LtpSynapse() {
  const [ampa, setAmpa] = useState(START);
  const [event, setEvent] = useState<Event | null>(null);
  const [tests, setTests] = useState<number[]>([]);
  const [nextId, setNextId] = useState(1);

  function fire(kind: Kind) {
    const glu = kind !== "depol";
    const depol = kind !== "test";
    const open = glu && depol;
    const added = open ? Math.min(ADD, MAX - ampa) : 0;
    setEvent({ id: nextId, kind, glu, depol, open, added });
    setNextId(nextId + 1);
    if (added) setAmpa(ampa + added);
    if (kind === "test") setTests((t) => [...t, ampa].slice(-10));
  }

  const slots = Array.from({ length: ampa }, (_, i) => i);
  const slotX = (i: number) => {
    const side = i % 2 === 0 ? -1 : 1;
    const k = Math.floor(i / 2);
    return 200 + side * (34 + k * 22);
  };
  const glutamate = Array.from({ length: 9 }, (_, i) => 130 + i * 17);
  const calcium = [190, 200, 210, 196, 206];
  const firstNew = ampa - (event?.added ?? 0);

  return (
    <Frame
      title="Long-term potentiation at one synapse"
      caption="A simplified model, not real data. Real LTP involves many more steps, but the core logic is as shown: the NMDA receptor opens only when glutamate and depolarisation coincide, and the calcium that enters leads to more AMPA receptors, so the same test pulse gives a bigger response."
    >
      <style>{`
        @keyframes bltp-fall { from { transform: translateY(-46px); opacity: 1; } 80% { opacity: 1; } to { transform: translateY(0); opacity: 0; } }
        @keyframes bltp-enter { from { transform: translateY(-34px); opacity: 1; } 85% { opacity: 1; } to { transform: translateY(26px); opacity: 0; } }
        @keyframes bltp-new { from { opacity: 0; } to { opacity: 1; } }
        .bltp-glu { animation: bltp-fall 0.9s ease-in forwards; }
        .bltp-ca { animation: bltp-enter 1.1s ease-in 0.6s both; }
        .bltp-add { animation: bltp-new 0.6s ease-out 1.4s both; }
        @media (prefers-reduced-motion: reduce) { .bltp-glu, .bltp-ca { display: none; } .bltp-add { animation: none; } }
      `}</style>

      <div className="flex flex-wrap gap-2">
        {(["test", "train", "depol", "paired"] as Kind[]).map((k) => (
          <Pill key={k} active={event?.kind === k} onClick={() => fire(k)}>
            {LABEL[k]}
          </Pill>
        ))}
        <button
          type="button"
          className="text-sm text-accent underline underline-offset-2"
          onClick={() => {
            setAmpa(START);
            setEvent(null);
            setTests([]);
          }}
        >
          Reset
        </button>
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={`Synapse with ${ampa} AMPA receptors. ${event ? `Last action: ${LABEL[event.kind]}. NMDA receptor ${event.open ? "opened" : "stayed shut"}.` : "No action yet."}`}
        >
          {/* sending terminal */}
          <path d="M70,20 L330,20 L330,80 Q330,112 290,112 L110,112 Q70,112 70,80 Z" fill={C.a} fillOpacity="0.08" stroke={C.soft} />
          <text x="200" y="38" textAnchor="middle" fontSize="11" fill={C.soft}>sending cell</text>
          {[120, 150, 250, 280, 175, 225].map((cx, i) => (
            <circle key={i} cx={cx} cy={i < 4 ? 70 : 86} r="9" fill="none" stroke={C.soft} />
          ))}

          {/* receiving cell, tinted when depolarised */}
          <path d={`M40,${MEM} L360,${MEM} L360,${H - 10} L40,${H - 10} Z`} fill={C.b} fillOpacity={event?.depol ? 0.16 : 0.04} stroke="none" />
          <line x1="40" x2="360" y1={MEM} y2={MEM} stroke={C.soft} strokeWidth="2" />
          <text x="200" y={H - 18} textAnchor="middle" fontSize="11" fill={C.soft}>
            receiving cell{event?.depol ? " (depolarised)" : ""}
          </text>

          {/* NMDA receptor in the middle */}
          <g>
            <rect x="186" y={MEM - 12} width="10" height="26" rx="2" fill={C.b} />
            <rect x="204" y={MEM - 12} width="10" height="26" rx="2" fill={C.b} />
            {!event?.open && <rect x="196" y={MEM - 4} width="8" height="8" fill={C.b} />}
            <text x="200" y={MEM + 32} textAnchor="middle" fontSize="10" fill={C.b}>
              NMDA {event?.open ? "open" : "shut"}
            </text>
          </g>

          {/* AMPA receptors */}
          {slots.map((i) => (
            <g key={i} className={event && i >= firstNew ? "bltp-add" : undefined}>
              <rect x={slotX(i) - 5} y={MEM - 9} width="10" height="18" rx="3" fill={C.a} />
            </g>
          ))}
          <text x="60" y={MEM - 16} fontSize="10" fill={C.a}>AMPA</text>

          {/* animated particles, remounted for each event */}
          {event && (
            <g key={event.id}>
              {event.glu &&
                glutamate.map((gx, i) => (
                  <circle key={`g${i}`} className="bltp-glu" cx={gx} cy={MEM - 14} r="3.5" fill="currentColor" style={{ animationDelay: `${(i % 3) * 0.08}s` }} />
                ))}
              {event.open &&
                calcium.map((cx, i) => (
                  <circle key={`c${i}`} className="bltp-ca" cx={cx} cy={MEM} r="3.5" fill={C.good} style={{ animationDelay: `${0.6 + i * 0.1}s` }} />
                ))}
            </g>
          )}
          {event?.open && (
            <text x="232" y={MEM + 48} fontSize="11" fill={C.good}>
              calcium in
            </text>
          )}
          {event?.glu && (
            <text x="340" y={MEM - 22} textAnchor="end" fontSize="10" fill={C.soft}>
              glutamate
            </text>
          )}
        </svg>

        <svg viewBox="0 0 240 250" className="w-full" role="img" aria-label={`Test pulse responses so far: ${tests.length ? tests.join(", ") : "none"}.`}>
          <text x="10" y="16" fontSize="11" fill={C.soft}>Response to each test pulse</text>
          <line x1="30" x2="230" y1="220" y2="220" stroke={C.grid} />
          {[0, 4, 8, 12].map((v) => (
            <g key={v}>
              <line x1="30" x2="230" y1={220 - v * 15} y2={220 - v * 15} stroke={C.grid} />
              <text x="24" y={224 - v * 15} textAnchor="end" fontSize="10" fill={C.soft}>{v}</text>
            </g>
          ))}
          {tests.map((v, i) => (
            <rect key={i} x={36 + i * 19} y={220 - v * 15} width="14" height={v * 15} fill={C.a} fillOpacity={0.4 + 0.6 * (v / MAX)} />
          ))}
          {!tests.length && (
            <text x="130" y="140" textAnchor="middle" fontSize="11" fill={C.soft}>
              Press &quot;Test pulse&quot; to measure
            </text>
          )}
          <text x="130" y="240" textAnchor="middle" fontSize="10" fill={C.soft}>arbitrary units</text>
        </svg>
      </div>

      <p className="mt-2 text-sm" aria-live="polite">
        {event ? EXPLAIN[event.kind] : "Start with a test pulse to see the synapse's baseline strength, then try the other actions and test again."}
        {event?.open && event.added === 0 ? " (This model caps the number of receptors.)" : ""}
      </p>
      <p className="mt-1 text-sm text-muted">AMPA receptors at this synapse: {ampa}</p>
    </Frame>
  );
}
