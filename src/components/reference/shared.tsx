"use client";

import { useSyncExternalStore } from "react";

export type ModuleOption = { slug: string; number: number; title: string; hue: number };

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-sm ${active ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground/40"}`}
    >
      {children}
    </button>
  );
}

export function ModuleTag({ module }: { module: ModuleOption | undefined }) {
  if (!module) return null;
  return (
    <span
      className="inline-block rounded px-1.5 py-0.5 text-[11px] font-medium"
      style={{ background: `oklch(0.55 0.13 ${module.hue} / 0.14)`, color: `oklch(0.5 0.13 ${module.hue})` }}
      title={module.title}
    >
      M{module.number}
    </span>
  );
}

export function UnconfirmedTag() {
  return (
    <span className="rounded border border-amber-500/60 px-1.5 py-0.5 text-[11px] text-amber-700 dark:text-amber-400">
      citation not confirmed
    </span>
  );
}

export const inputClass = "rounded-md border border-line bg-card px-3 py-2 text-sm";

function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

/** The URL hash without "#", or "" during server rendering. */
export function useHash(): string {
  return useSyncExternalStore(
    subscribeHash,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => "",
  );
}

export function setHash(value: string) {
  const url = `${window.location.pathname}${window.location.search}${value ? `#${value}` : ""}`;
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export function normalise(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");
}
