"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, useSyncExternalStore } from "react";

type Theme = "light" | "dark" | "system";

const PRIMARY = [
  { href: "/", label: "Course", match: (p: string) => p === "/" || p.startsWith("/modules") },
  { href: "/review", label: "Review", match: (p: string) => p.startsWith("/review") },
  { href: "/labs", label: "Labs", match: (p: string) => p.startsWith("/labs") },
  { href: "/handbook", label: "Handbook", match: (p: string) => p.startsWith("/handbook") },
  { href: "/journal", label: "Journal", match: (p: string) => p.startsWith("/journal") },
  { href: "/progress", label: "Progress", match: (p: string) => p.startsWith("/progress") },
];

const REFERENCE = [
  { href: "/library", label: "Library", match: (p: string) => p.startsWith("/library") },
  { href: "/glossary", label: "Glossary", match: (p: string) => p.startsWith("/glossary") },
  { href: "/evidence", label: "Evidence", match: (p: string) => p.startsWith("/evidence") },
  { href: "/offline", label: "Offline", match: (p: string) => p.startsWith("/offline") },
];

function Icon({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  moon: "M20 14.5A8 8 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z",
  system: "M4 5h16v11H4zM9 20h6M12 16v4",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-3.8-3.8",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
};

// ---- theme ----

function readTheme(): Theme {
  if (typeof window === "undefined") return "system";
  const t = window.localStorage.getItem("theme");
  return t === "light" || t === "dark" ? t : "system";
}

function applyTheme(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function setTheme(theme: Theme) {
  if (theme === "system") window.localStorage.removeItem("theme");
  else window.localStorage.setItem("theme", theme);
  applyTheme(theme);
  listeners.forEach((l) => l());
}

function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "system");

  // Follow the operating system while the choice is "system".
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readTheme() === "system") applyTheme("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const options: { value: Theme; label: string; icon: string }[] = [
    { value: "light", label: "Light", icon: ICONS.sun },
    { value: "system", label: "Match system", icon: ICONS.system },
    { value: "dark", label: "Dark", icon: ICONS.moon },
  ];

  return (
    <div role="radiogroup" aria-label="Colour theme" className="flex items-center rounded-full border border-line bg-card p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={theme === o.value}
          aria-label={o.label}
          title={o.label}
          onClick={() => setTheme(o.value)}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
            theme === o.value ? "bg-foreground text-background" : "text-muted hover:text-foreground"
          }`}
        >
          <Icon d={o.icon} size={15} />
        </button>
      ))}
    </div>
  );
}

// ---- navigation ----

function NavLinks({ pathname, onNavigate, stacked }: { pathname: string; onNavigate?: () => void; stacked?: boolean }) {
  const link = (l: (typeof PRIMARY)[number]) => {
    const active = l.match(pathname);
    return (
      <Link
        key={l.href}
        href={l.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={`rounded-md px-2.5 py-1.5 text-sm transition-colors ${
          active ? "bg-foreground/[0.08] font-medium text-foreground" : "text-muted hover:bg-foreground/[0.05] hover:text-foreground"
        } ${stacked ? "block" : ""}`}
      >
        {l.label}
      </Link>
    );
  };
  return (
    <>
      {PRIMARY.map(link)}
      <span aria-hidden="true" className={stacked ? "my-1 block h-px bg-line" : "mx-1 h-4 w-px bg-line"} />
      {REFERENCE.map(link)}
    </>
  );
}

function HeaderInner() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-5">
        <Link href="/" className="mr-2 flex items-center gap-2 font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-sm font-bold text-background">
            M
          </span>
          Mindworks
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <NavLinks pathname={pathname} />
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search"
            title="Search"
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-line bg-card transition-colors hover:text-foreground ${
              pathname.startsWith("/search") ? "text-foreground" : "text-muted"
            }`}
          >
            <Icon d={ICONS.search} size={15} />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-card text-muted lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon d={open ? ICONS.close : ICONS.menu} size={16} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line px-5 py-3 lg:hidden">
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} stacked />
        </nav>
      )}
    </header>
  );
}

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-5">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-sm font-bold text-background">
            M
          </span>
          Mindworks
        </Link>
      </div>
    </header>
  );
}

export function SiteHeader() {
  return (
    <Suspense fallback={<HeaderFallback />}>
      <HeaderInner />
    </Suspense>
  );
}

/** Thin bar at the top of a lesson showing how far down the page the reader is. */
export function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-14 z-40 h-0.5">
      <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${pct})` }} />
    </div>
  );
}
