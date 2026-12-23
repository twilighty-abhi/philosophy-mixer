"use client";

import type { ComponentType } from "react";
import { IllusoryTruthDemo } from "./c-illusory-truth";
import { PropagandaTechniqueSpotter } from "./c-technique-spotter";
import { FakeNewsConcentration } from "./c-fake-news-concentration";
import { CorrectionGap } from "./c-correction-gap";
import { CorrectionBuilder } from "./c-correction-builder";
import { InvestmentModel } from "./c-investment-model";
import { ControlPattern } from "./c-control-pattern";
import { BoundedChoice } from "./c-bounded-choice";
import { GroupWarningSigns } from "./c-group-warning-signs";
import { GaslightingTimeline } from "./c-gaslighting-timeline";
import { GaslightingSorter } from "./c-gaslighting-sorter";

// Visuals registered by unit c of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "propaganda-illusory-truth-demo": IllusoryTruthDemo,
  "propaganda-technique-spotter": PropagandaTechniqueSpotter,
  "misinformation-concentration": FakeNewsConcentration,
  "correction-mental-model-gap": CorrectionGap,
  "correction-builder": CorrectionBuilder,
  "coercive-control-investment-model": InvestmentModel,
  "coercive-control-pattern-timeline": ControlPattern,
  "cults-bounded-choice": BoundedChoice,
  "cults-warning-signs": GroupWarningSigns,
  "gaslighting-term-timeline": GaslightingTimeline,
  "gaslighting-pattern-sorter": GaslightingSorter,
};
