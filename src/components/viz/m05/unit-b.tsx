"use client";

import type { ComponentType } from "react";
import { HomeostasisLoop } from "./b-homeostasis";
import { NeedsLadder } from "./b-needs-ladder";
import { SdtContinuum } from "./b-sdt-continuum";
import { SdtNeedsRating } from "./b-sdt-needs";
import { RewardEffects } from "./b-reward-effects";
import { HabitCurve } from "./b-habit-curve";
import { EgoDepletionEvidence } from "./b-ego-depletion";
import { IfThenPlanner } from "./b-if-then-planner";
import { MarshmallowTrust } from "./b-marshmallow-trust";

// Visuals registered by unit b of module 5. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "homeostasis-feedback-loop": HomeostasisLoop,
  "needs-ladder-vs-independent": NeedsLadder,
  "sdt-motivation-continuum": SdtContinuum,
  "sdt-three-needs-rating": SdtNeedsRating,
  "reward-undermining-effect-sizes": RewardEffects,
  "habit-automaticity-curve": HabitCurve,
  "ego-depletion-evidence-timeline": EgoDepletionEvidence,
  "if-then-plan-builder": IfThenPlanner,
  "marshmallow-trust-decision": MarshmallowTrust,
};
