"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSnapshot() {
  return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(QUERY).matches;
}

/** True when the reader's system asks for reduced motion. False during server rendering. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/**
 * A model clock driven by requestAnimationFrame. `t` runs from 0 to `end` in model units;
 * `msPerUnit` sets how many real milliseconds one model unit takes. The loop stops at `end`
 * and is cancelled on unmount or when playing stops.
 */
export function useModelClock(end: number, msPerUnit: number) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const tRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const step = Math.min(now - last, 60) / msPerUnit;
      last = now;
      const next = Math.min(end, tRef.current + step);
      tRef.current = next;
      setT(next);
      if (next >= end) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, end, msPerUnit]);

  const seek = (v: number) => {
    const c = Math.max(0, Math.min(end, v));
    tRef.current = c;
    setT(c);
  };

  return { t, playing, setPlaying, seek };
}
