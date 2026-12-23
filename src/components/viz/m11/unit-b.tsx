"use client";

import type { ComponentType } from "react";
import { FalsifiabilitySorter } from "./b-falsifiability-sorter";
import { KuhnCycle } from "./b-kuhn-cycle";
import { TestimonyTrustSorter } from "./b-trust-sources";
import { TrolleyJudge } from "./b-trolley-judge";

// Visuals registered by unit b of module 11. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "testimony-trust-sorter": TestimonyTrustSorter,
  "popper-falsifiability-sorter": FalsifiabilitySorter,
  "kuhn-paradigm-cycle": KuhnCycle,
  "trolley-judge-compare": TrolleyJudge,
};
