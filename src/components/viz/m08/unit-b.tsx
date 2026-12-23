"use client";

import type { ComponentType } from "react";
import { ComplianceSequenceStepper } from "./b-sequence-stepper";
import { ComplianceEffectSizeCheck } from "./b-effect-size-check";
import { AdMeasurementNoise } from "./b-ad-measurement";
import { PricingTrickSpotter } from "./b-pricing-spotter";
import { ChoiceOverloadSpread } from "./b-choice-overload-spread";
import { NudgeEffectShrinkage } from "./b-nudge-shrinkage";
import { NudgePublicationFunnel } from "./b-publication-funnel";
import { DarkPatternSignupAudit } from "./b-dark-pattern-flow";
import { NegotiationFirstOfferDemo } from "./b-first-offer";

// Visuals registered by unit b of module 8. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "compliance-sequence-stepper": ComplianceSequenceStepper,
  "compliance-effect-size-check": ComplianceEffectSizeCheck,
  "advertising-measurement-noise": AdMeasurementNoise,
  "pricing-trick-spotter": PricingTrickSpotter,
  "choice-overload-meta-spread": ChoiceOverloadSpread,
  "nudge-effect-shrinkage": NudgeEffectShrinkage,
  "nudge-publication-bias-funnel": NudgePublicationFunnel,
  "dark-pattern-signup-audit": DarkPatternSignupAudit,
  "negotiation-first-offer-demo": NegotiationFirstOfferDemo,
};
