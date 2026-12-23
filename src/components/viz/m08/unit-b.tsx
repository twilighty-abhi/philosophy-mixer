"use client";

import type { ComponentType } from "react";
import { ComplianceSequenceStepper } from "./b-sequence-stepper";
import { ComplianceEffectSizeCheck } from "./b-effect-size-check";
import { AdMeasurementNoise } from "./b-ad-measurement";
import { PricingTrickSpotter } from "./b-pricing-spotter";
import { ChoiceOverloadSpread } from "./b-choice-overload-spread";

// Visuals registered by unit b of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "compliance-sequence-stepper": ComplianceSequenceStepper,
  "compliance-effect-size-check": ComplianceEffectSizeCheck,
  "advertising-measurement-noise": AdMeasurementNoise,
  "pricing-trick-spotter": PricingTrickSpotter,
  "choice-overload-meta-spread": ChoiceOverloadSpread,
};
