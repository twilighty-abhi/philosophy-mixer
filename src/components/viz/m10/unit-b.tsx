"use client";

import type { ComponentType } from "react";
import { FreeWillTree } from "./b-freewill-tree";
import { FrankfurtCase } from "./b-frankfurt-case";
import { LibetTimeline } from "./b-libet-timeline";
import { NoiseAccumulator } from "./b-noise-accumulator";
import { NkSurvey } from "./b-nk-survey";
import { BeliefLedger } from "./b-belief-ledger";
import { ShipOfTheseus } from "./b-ship-theseus";
import { OfficerChain } from "./b-officer-chain";
import { IdentityCases } from "./b-identity-cases";
import { MoralSelfRater } from "./b-moral-self-rater";
import { IntrospectionHunt } from "./b-introspection-hunt";

// Visuals registered by unit b of module 10. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "freewill-position-tree": FreeWillTree,
  "freewill-frankfurt-case": FrankfurtCase,
  "libet-rp-timeline": LibetTimeline,
  "libet-noise-accumulator": NoiseAccumulator,
  "freewill-abstract-concrete-survey": NkSurvey,
  "freewill-belief-replication-ledger": BeliefLedger,
  "identity-ship-of-theseus": ShipOfTheseus,
  "identity-brave-officer-chain": OfficerChain,
  "identity-teleporter-cases": IdentityCases,
  "self-moral-change-rater": MoralSelfRater,
  "self-hume-introspection-hunt": IntrospectionHunt,
};
