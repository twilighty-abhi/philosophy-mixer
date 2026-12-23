"use client";

import type { ComponentType } from "react";
import { FreeWillTree } from "./b-freewill-tree";
import { FrankfurtCase } from "./b-frankfurt-case";
import { LibetTimeline } from "./b-libet-timeline";
import { NoiseAccumulator } from "./b-noise-accumulator";
import { NkSurvey } from "./b-nk-survey";
import { BeliefLedger } from "./b-belief-ledger";

// Visuals registered by unit b of module 10. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "freewill-position-tree": FreeWillTree,
  "freewill-frankfurt-case": FrankfurtCase,
  "libet-rp-timeline": LibetTimeline,
  "libet-noise-accumulator": NoiseAccumulator,
  "freewill-abstract-concrete-survey": NkSurvey,
  "freewill-belief-replication-ledger": BeliefLedger,
};
