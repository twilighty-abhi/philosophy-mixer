"use client";

import type { ComponentType } from "react";
import { BarnumDemo } from "./a-barnum-demo";
import { ChangePlan } from "./a-change-plan";
import { ComBPlanner } from "./a-com-b-planner";
import { ContextFace } from "./a-context-face";
import { HabitTracker } from "./a-habit-tracker";
import { HitTally } from "./a-hit-tally";
import { IntentionGap } from "./a-intention-gap";
import { NonverbalSorter } from "./a-nonverbal-sorter";
import { PlanBuilder } from "./a-plan-builder";
import { PublicationBias } from "./a-publication-bias";
import { RamGates } from "./a-ram-gates";
import { ThinSliceScatter } from "./a-thin-slice-scatter";

// Visuals registered by unit a of module 12. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "person-perception-thin-slice-scatter": ThinSliceScatter,
  "person-perception-ram-gates": RamGates,
  "nonverbal-claim-sorter": NonverbalSorter,
  "nonverbal-context-face": ContextFace,
  "cold-reading-barnum-demo": BarnumDemo,
  "cold-reading-hit-tally": HitTally,
  "behaviour-change-intention-gap": IntentionGap,
  "behaviour-change-com-b-planner": ComBPlanner,
  "behaviour-change-if-then-builder": PlanBuilder,
  "behaviour-change-habit-tracker": HabitTracker,
  "behaviour-change-publication-bias-funnel": PublicationBias,
  "behaviour-change-personal-plan": ChangePlan,
};
