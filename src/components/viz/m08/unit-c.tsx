"use client";

import type { ComponentType } from "react";
import { IllusoryTruthDemo } from "./c-illusory-truth";
import { PropagandaTechniqueSpotter } from "./c-technique-spotter";
import { FakeNewsConcentration } from "./c-fake-news-concentration";
import { CorrectionGap } from "./c-correction-gap";
import { CorrectionBuilder } from "./c-correction-builder";

// Visuals registered by unit c of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "propaganda-illusory-truth-demo": IllusoryTruthDemo,
  "propaganda-technique-spotter": PropagandaTechniqueSpotter,
  "misinformation-concentration": FakeNewsConcentration,
  "correction-mental-model-gap": CorrectionGap,
  "correction-builder": CorrectionBuilder,
};
