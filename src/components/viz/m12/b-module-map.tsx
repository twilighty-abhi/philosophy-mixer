"use client";

import { useMemo, useState } from "react";
import { C, Frame, Pill } from "../shared";
import { LINKS, MODULES, THEMES } from "./b-connections-data";
import { LessonLinks } from "./b-lesson-links";

// An interactive map of how the course modules connect, built from connections.md.
// Pick a module to see its links, pick a link to see why it exists and which lessons carry it,
// or pick a recurring theme to see which modules it crosses.

const W = 560;
const H = 440;
const CX = W / 2;
const CY = H / 2 + 4;
const R = 175;

function pos(n: number) {
  const a = -Math.PI / 2 + (n / MODULES.length) * Math.PI * 2;
  return { x: CX + R * Math.cos(a), y: CY + R * 0.9 * Math.sin(a) };
}

const modOf = (code: string) => Number(code.slice(1, code.indexOf(" ")));

export function ModuleMap() {
  const [mod, setMod] = useState<number | null>(12);
  const [link, setLink] = useState<number | null>(null);
  const [theme, setTheme] = useState<number | null>(null);

  const pairs = useMemo(() => {
    const seen = new Map<string, { a: number; b: number; links: number[] }>();
    LINKS.forEach((l, i) =>
      l.from.forEach((a) =>
        l.to.forEach((b) => {
          if (a === b) return;
          const key = `${a}-${b}`;
          const cur = seen.get(key) ?? { a, b, links: [] };
          cur.links.push(i);
          seen.set(key, cur);
        }),
      ),
    );
    return [...seen.values()];
  }, []);

  const themeMods = theme === null ? null : new Set(THEMES[theme].codes.map(modOf));
  const active = (p: { a: number; b: number; links: number[] }) => {
    if (link !== null) return p.links.includes(link);
    if (theme !== null) return false;
    if (mod !== null) return p.a === mod || p.b === mod;
    return true;
  };
  const visibleLinks = mod === null ? [] : LINKS.map((l, i) => ({ l, i })).filter(({ l }) => l.from.includes(mod) || l.to.includes(mod));
  const sel = link === null ? null : LINKS[link];
  const nActive = pairs.filter(active).length;

  return (
    <Frame
      title="Explore it: how the modules connect"
      caption="Built from the course's connections map, which was checked against every module's lesson list. Lines show that one module's lessons feed another's; they are not claims about how strong the evidence is. Click a module, then a link, to see the lessons that carry it."
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label={
          theme !== null
            ? `Theme ${THEMES[theme].title} crosses modules ${[...(themeMods ?? [])].sort((a, b) => a - b).join(", ")}.`
            : sel
              ? `Link ${sel.title}: from module ${sel.from.join(", ")} to module ${sel.to.join(", ")}.`
              : mod !== null
                ? `Module ${mod}, ${MODULES[mod].name}, has ${nActive} connections to other modules.`
                : `Map of ${MODULES.length} modules and ${pairs.length} connections.`
        }
      >
        <defs>
          <marker id="b-map-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        {pairs.map((p) => {
          const s = pos(p.a);
          const t = pos(p.b);
          const dx = t.x - s.x;
          const dy = t.y - s.y;
          const len = Math.hypot(dx, dy) || 1;
          const on = active(p);
          return (
            <line
              key={`${p.a}-${p.b}`}
              x1={s.x + (dx / len) * 24}
              y1={s.y + (dy / len) * 24}
              x2={t.x - (dx / len) * 26}
              y2={t.y - (dy / len) * 26}
              stroke="currentColor"
              strokeOpacity={on ? 0.75 : 0.08}
              strokeWidth={on ? 1.8 : 1}
              markerEnd={on ? "url(#b-map-arrow)" : undefined}
              style={{ color: on && (link !== null || mod !== null) ? C.a : undefined }}
            />
          );
        })}
        {MODULES.map((m) => {
          const p = pos(m.n);
          const hl = theme !== null ? themeMods?.has(m.n) : mod === m.n;
          return (
            <g key={m.n} onClick={() => { setMod(m.n); setLink(null); setTheme(null); }} style={{ cursor: "pointer" }}>
              <circle cx={p.x} cy={p.y} r={22} fill={hl ? C.b : "var(--card)"} fillOpacity={hl ? 0.85 : 1} stroke="currentColor" strokeOpacity={0.5} />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="14" fontWeight={600} fill="currentColor">
                {m.short}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2">
        <label className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">Module</span>
          <select
            value={mod ?? ""}
            onChange={(e) => {
              setMod(e.target.value === "" ? null : Number(e.target.value));
              setLink(null);
              setTheme(null);
            }}
            className="rounded-md border border-line bg-transparent px-2 py-1"
          >
            <option value="">All modules</option>
            {MODULES.map((m) => (
              <option key={m.n} value={m.n}>
                {m.n}. {m.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {mod !== null && theme === null && (
        <div className="mt-3">
          <p className="text-sm text-muted">
            Links touching module {mod}, {MODULES[mod].name}:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {visibleLinks.map(({ l, i }) => (
              <Pill key={i} active={link === i} onClick={() => setLink(link === i ? null : i)}>
                {l.title}
              </Pill>
            ))}
          </div>
        </div>
      )}

      {sel && theme === null && (
        <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
          <p className="font-medium">
            {sel.title}: {sel.from.map((n) => MODULES[n].name).join(", ")} to {sel.to.map((n) => MODULES[n].name).join(", ")}
          </p>
          <p className="mt-1">{sel.why}</p>
          <p className="mt-2 text-muted">Lessons that carry this link:</p>
          <LessonLinks className="mt-1" codes={sel.codes} />
        </div>
      )}

      <div className="mt-4">
        <p className="text-sm text-muted">Or follow a theme that runs across modules:</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {THEMES.map((t, i) => (
            <Pill
              key={t.title}
              active={theme === i}
              onClick={() => {
                setTheme(theme === i ? null : i);
                setLink(null);
              }}
            >
              {t.title}
            </Pill>
          ))}
        </div>
        {theme !== null && (
          <div className="mt-3 rounded-lg border border-line p-3 text-sm" aria-live="polite">
            <p className="font-medium">{THEMES[theme].title}</p>
            <p className="mt-1">{THEMES[theme].why}</p>
            <LessonLinks className="mt-2" codes={THEMES[theme].codes} />
          </div>
        )}
      </div>
    </Frame>
  );
}
