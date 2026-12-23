"use client";

import { useMemo, useState } from "react";
import type { ConceptMap as ConceptMapData, MapTerm } from "@/lib/library";

const SIZE = 760;
const C = SIZE / 2;
const R = 300;
const TERM_R = 180;

type Pt = { x: number; y: number };

function polar(angle: number, r: number): Pt {
  return { x: C + r * Math.cos(angle), y: C + r * Math.sin(angle) };
}

function curve(a: Pt, b: Pt, pull = 0.4) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const cx = C + (mx - C) * pull;
  const cy = C + (my - C) * pull;
  return `M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
}

function quantile(values: number[], q: number) {
  if (values.length === 0) return 1;
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(q * (s.length - 1))];
}

export function ConceptMap({ data, onTerm }: { data: ConceptMapData; onTerm: (id: string) => void }) {
  const { modules, terms, edges } = data;
  const maxW = Math.max(1, ...edges.map((e) => e.weight));
  const minW = Math.min(maxW, ...edges.map((e) => e.weight));
  const [threshold, setThreshold] = useState(() => quantile(edges.map((e) => e.weight), 0.75));
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverModule, setHoverModule] = useState<string | null>(null);
  const [hoverTerm, setHoverTerm] = useState<string | null>(null);

  const angle = useMemo(() => {
    const m = new Map<string, number>();
    modules.forEach((mod, i) => m.set(mod.slug, -Math.PI / 2 + (2 * Math.PI * i) / modules.length));
    return m;
  }, [modules]);
  const bySlug = useMemo(() => new Map(modules.map((m) => [m.slug, m])), [modules]);

  const pos = (slug: string): Pt => (slug === selected ? { x: C, y: C } : polar(angle.get(slug) ?? 0, R));
  const width = (w: number) => 1 + (7 * (w - minW)) / Math.max(1, maxW - minW);

  // Terms of the selected module that appear in other modules, placed on an inner ring
  // in the direction of the modules they link to.
  const placed = useMemo(() => {
    if (!selected) return [] as (MapTerm & { p: Pt; a: number })[];
    const own = terms.filter((t) => t.moduleSlug === selected && t.appearsIn.length > 0);
    const withAngle = own.map((t) => {
      let sx = 0;
      let sy = 0;
      for (const s of t.appearsIn) {
        const a = angle.get(s) ?? 0;
        sx += Math.cos(a);
        sy += Math.sin(a);
      }
      const mean = sx === 0 && sy === 0 ? 0 : Math.atan2(sy, sx);
      return { t, mean };
    });
    withAngle.sort((a, b) => a.mean - b.mean || a.t.term.localeCompare(b.t.term));
    const n = withAngle.length;
    const start = withAngle[0]?.mean ?? 0;
    return withAngle.map(({ t }, i) => {
      const a = start + (2 * Math.PI * i) / Math.max(1, n);
      return { ...t, a, p: polar(a, TERM_R) };
    });
  }, [selected, terms, angle]);

  const shared = useMemo(() => {
    if (!selected) return [];
    const byOther = new Map<string, { id: string; term: string; from: string }[]>();
    for (const t of terms) {
      if (t.moduleSlug === selected) {
        for (const o of t.appearsIn) {
          if (!byOther.has(o)) byOther.set(o, []);
          byOther.get(o)!.push({ id: t.id, term: t.term, from: selected });
        }
      } else if (t.appearsIn.includes(selected)) {
        if (!byOther.has(t.moduleSlug)) byOther.set(t.moduleSlug, []);
        byOther.get(t.moduleSlug)!.push({ id: t.id, term: t.term, from: t.moduleSlug });
      }
    }
    return [...byOther.entries()]
      .map(([slug, list]) => ({ slug, list: list.sort((a, b) => a.term.localeCompare(b.term)) }))
      .sort((a, b) => b.list.length - a.list.length);
  }, [selected, terms]);

  const visibleEdges = selected
    ? edges.filter((e) => e.a === selected || e.b === selected)
    : edges.filter((e) => e.weight >= threshold);
  const labelAll = placed.length <= 48;
  const unlinked = selected ? terms.filter((t) => t.moduleSlug === selected && t.appearsIn.length === 0).length : 0;
  const sel = selected ? bySlug.get(selected) : null;

  const toggle = (slug: string) => {
    setSelected((s) => (s === slug ? null : slug));
    setHoverTerm(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          {selected ? (
            <button type="button" onClick={() => setSelected(null)} className="rounded-md border border-line px-3 py-1.5 hover:border-foreground/40">
              ← All modules
            </button>
          ) : (
            <label className="flex items-center gap-3 text-muted">
              Links with at least
              <input
                type="range"
                min={minW}
                max={maxW}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                aria-label="Minimum shared terms for a link to show"
              />
              <span className="w-24 tabular-nums text-foreground">{threshold} shared terms</span>
            </label>
          )}
          <span className="text-muted">
            {selected
              ? `${placed.length} of ${sel?.terms ?? 0} terms reach other modules`
              : `${visibleEdges.length} of ${edges.length} links shown`}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="mt-3 w-full max-w-[760px] rounded-xl border border-line bg-card"
          role="img"
          aria-label={
            selected
              ? `Concept map centred on module ${sel?.number}, ${sel?.title}`
              : "Concept map of the course modules and the terms they share"
          }
        >
          {/* Module-to-module links */}
          <g fill="none" stroke="currentColor" className="text-muted">
            {visibleEdges.map((e) => {
              const lit = hoverModule && (e.a === hoverModule || e.b === hoverModule);
              return (
                <path
                  key={`${e.a}-${e.b}`}
                  d={curve(pos(e.a), pos(e.b), selected ? 1 : 0.4)}
                  strokeWidth={width(e.weight)}
                  strokeOpacity={lit ? 0.85 : selected ? 0.35 : 0.3 + (0.4 * (e.weight - minW)) / Math.max(1, maxW - minW)}
                  strokeLinecap="round"
                >
                  <title>{`${bySlug.get(e.a)?.title} and ${bySlug.get(e.b)?.title}: ${e.weight} shared terms`}</title>
                </path>
              );
            })}
          </g>

          {/* Selected module's terms and their links out */}
          {selected && (
            <g>
              {placed.map((t) =>
                t.appearsIn.map((o) => {
                  const lit = hoverTerm === t.id || hoverModule === o;
                  const hue = bySlug.get(o)?.hue ?? 0;
                  return (
                    <line
                      key={`${t.id}-${o}`}
                      x1={t.p.x}
                      y1={t.p.y}
                      x2={pos(o).x}
                      y2={pos(o).y}
                      stroke={`oklch(0.6 0.13 ${hue})`}
                      strokeOpacity={lit ? 0.9 : hoverTerm || hoverModule ? 0.04 : 0.14}
                      strokeWidth={lit ? 1.5 : 1}
                    />
                  );
                }),
              )}
              {placed.map((t) => {
                const lit = hoverTerm === t.id;
                const deg = (t.a * 180) / Math.PI;
                const flip = Math.cos(t.a) < 0;
                const showLabel = labelAll || lit || (hoverModule !== null && t.appearsIn.includes(hoverModule));
                return (
                  <g
                    key={t.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${t.term}, appears in ${t.appearsIn.length} other modules`}
                    onMouseEnter={() => setHoverTerm(t.id)}
                    onMouseLeave={() => setHoverTerm(null)}
                    onFocus={() => setHoverTerm(t.id)}
                    onBlur={() => setHoverTerm(null)}
                    onClick={() => onTerm(t.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onTerm(t.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <circle cx={t.p.x} cy={t.p.y} r={lit ? 6 : 4} fill={`oklch(0.55 0.13 ${sel?.hue ?? 0})`} stroke="var(--card)" strokeWidth={1} />
                    {showLabel && (
                      <text
                        x={t.p.x}
                        y={t.p.y}
                        transform={`rotate(${flip ? deg + 180 : deg} ${t.p.x} ${t.p.y})`}
                        dx={flip ? -9 : 9}
                        dy={3}
                        textAnchor={flip ? "end" : "start"}
                        fontSize={lit ? 12 : 9.5}
                        fontWeight={lit ? 600 : 400}
                        fill="currentColor"
                        className={lit ? "text-foreground" : "text-muted"}
                        style={{ pointerEvents: "none" }}
                      >
                        {t.term.length > 34 && !lit ? `${t.term.slice(0, 32)}…` : t.term}
                      </text>
                    )}
                    <title>{`${t.term} · also in ${t.appearsIn.map((o) => `M${bySlug.get(o)?.number}`).join(", ")}`}</title>
                  </g>
                );
              })}
            </g>
          )}

          {/* Module hubs */}
          {modules.map((m) => {
            const p = pos(m.slug);
            const r = 14 + Math.sqrt(m.terms) * 1.5;
            const isSel = m.slug === selected;
            const a = angle.get(m.slug) ?? 0;
            const outward = !isSel;
            const lx = outward ? p.x + Math.cos(a) * (r + 8) : p.x;
            const ly = outward ? p.y + Math.sin(a) * (r + 8) : p.y + r + 16;
            const anchor = !outward || Math.abs(Math.cos(a)) < 0.3 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
            const dim = selected && !isSel && !shared.some((s) => s.slug === m.slug);
            return (
              <g
                key={m.slug}
                role="button"
                tabIndex={0}
                aria-pressed={isSel}
                aria-label={`Module ${m.number}, ${m.title}, ${m.terms} terms`}
                onClick={() => toggle(m.slug)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(m.slug);
                  }
                }}
                onMouseEnter={() => setHoverModule(m.slug)}
                onMouseLeave={() => setHoverModule(null)}
                onFocus={() => setHoverModule(m.slug)}
                onBlur={() => setHoverModule(null)}
                className="cursor-pointer outline-none"
                opacity={dim ? 0.4 : 1}
              >
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isSel ? r + 6 : r}
                  fill={`oklch(0.6 0.13 ${m.hue})`}
                  stroke={hoverModule === m.slug || isSel ? "currentColor" : "var(--card)"}
                  strokeWidth={hoverModule === m.slug || isSel ? 2.5 : 2}
                  className="text-foreground"
                />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill="white" style={{ pointerEvents: "none" }}>
                  M{m.number}
                </text>
                <text
                  x={lx}
                  y={ly + (outward ? (Math.sin(a) > 0.5 ? 10 : Math.sin(a) < -0.5 ? -4 : 4) : 0)}
                  textAnchor={anchor}
                  fontSize={12}
                  fill="currentColor"
                  className="text-foreground"
                  style={{ pointerEvents: "none" }}
                >
                  {m.title.length > 26 ? `${m.title.slice(0, 24)}…` : m.title}
                </text>
                <title>{`${m.number}. ${m.title}: ${m.terms} terms. ${isSel ? "Click to show all modules." : "Click to see its terms."}`}</title>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-xs text-muted">
          A link means a term defined in one module also appears in the other module&apos;s lesson briefs or glossary.
          Thicker links share more terms. Select a module to see which of its terms travel, and where.
        </p>
      </div>

      <aside className="text-sm">
        {sel ? (
          <div>
            <h3 className="font-semibold" style={{ color: `oklch(0.5 0.13 ${sel.hue})` }}>
              {sel.number}. {sel.title}
            </h3>
            <p className="mt-1 text-muted">
              {sel.terms} terms; {placed.length} appear elsewhere
              {unlinked > 0 && `, ${unlinked} only here`}.
            </p>
            <ul className="mt-3 space-y-2">
              {shared.map(({ slug, list }) => {
                const o = bySlug.get(slug);
                return (
                  <li key={slug}>
                    <details>
                      <summary
                        className="cursor-pointer"
                        onMouseEnter={() => setHoverModule(slug)}
                        onMouseLeave={() => setHoverModule(null)}
                      >
                        <span style={{ color: `oklch(0.5 0.13 ${o?.hue ?? 0})` }}>
                          M{o?.number} {o?.title}
                        </span>{" "}
                        <span className="text-muted">{list.length}</span>
                      </summary>
                      <ul className="mt-1 space-y-0.5 pl-4">
                        {list.map((t) => (
                          <li key={`${t.id}-${slug}`}>
                            <button type="button" onClick={() => onTerm(t.id)} className="text-left text-accent hover:underline">
                              {t.term}
                            </button>
                            {t.from !== selected && <span className="text-xs text-muted"> (from M{o?.number})</span>}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <div>
            <h3 className="font-semibold">Strongest links</h3>
            <ol className="mt-2 space-y-1.5">
              {edges.slice(0, 10).map((e) => {
                const a = bySlug.get(e.a);
                const b = bySlug.get(e.b);
                return (
                  <li key={`${e.a}-${e.b}`} className="flex justify-between gap-3">
                    <span>
                      <button type="button" className="hover:underline" onClick={() => setSelected(e.a)}>
                        M{a?.number}
                      </button>{" "}
                      and{" "}
                      <button type="button" className="hover:underline" onClick={() => setSelected(e.b)}>
                        M{b?.number}
                      </button>
                    </span>
                    <span className="tabular-nums text-muted">{e.weight}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-muted">
              Counts are terms matched by name, so a common word can make a link look stronger than it is. Open a
              module to check the actual terms.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
