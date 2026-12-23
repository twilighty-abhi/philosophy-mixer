"use client";

import type { ComponentType } from "react";
import { HistoryTimeline } from "./a-timeline";
import { DondersReactionTime } from "./a-reaction-time";
import { IntrospectionRetest } from "./a-introspection";
import { FalsifiabilityGame } from "./a-falsifiability";
import { FreudClaimSorter } from "./a-freud-sorter";
import { ConditioningTrainer } from "./a-conditioning";
import { GarciaKoellingGrid } from "./a-garcia-grid";
import { GestaltPlayground, PhiMotion } from "./a-gestalt";
import { DigitSpanChunking } from "./a-digit-span";
import { SixLenses } from "./a-six-lenses";
import { SubfieldExplorer, TestItemBias } from "./a-subfields";
import { WhoWasStudied } from "./a-who-studied";

// Visuals registered by unit a of module 1. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "psych-history-timeline": HistoryTimeline,
  "donders-reaction-time": DondersReactionTime,
  "introspection-retest": IntrospectionRetest,
  "falsifiability-game": FalsifiabilityGame,
  "freud-claim-sorter": FreudClaimSorter,
  "classical-conditioning-trainer": ConditioningTrainer,
  "garcia-koelling-grid": GarciaKoellingGrid,
  "gestalt-grouping-playground": GestaltPlayground,
  "phi-motion-demo": PhiMotion,
  "digit-span-chunking": DigitSpanChunking,
  "six-lenses-perspectives": SixLenses,
  "psychology-subfield-map": SubfieldExplorer,
  "test-item-bias-sim": TestItemBias,
  "who-was-studied-check": WhoWasStudied,
};
