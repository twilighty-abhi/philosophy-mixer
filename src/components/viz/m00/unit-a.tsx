"use client";

import type { ComponentType } from "react";
import { InterleavingByMaterial, InterleavingFeltVsActual } from "./a-interleaving";
import { PaperAnatomyPasses } from "./a-paper-anatomy";
import { EffectSizeOverlap, PValueSimulator } from "./a-stats";
import { CorrelationHiddenVariable, SimpsonParadoxToggle } from "./a-correlation";
import { PHackingSimulator } from "./a-phacking";

// Visuals registered by unit a of module 0. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "interleaving-felt-vs-actual": InterleavingFeltVsActual,
  "interleaving-by-material": InterleavingByMaterial,
  "paper-anatomy-passes": PaperAnatomyPasses,
  "effect-size-overlap": EffectSizeOverlap,
  "p-value-simulator": PValueSimulator,
  "correlation-hidden-variable": CorrelationHiddenVariable,
  "simpson-paradox-toggle": SimpsonParadoxToggle,
  "p-hacking-simulator": PHackingSimulator,
};
