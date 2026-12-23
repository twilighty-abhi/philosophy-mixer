"use client";

import type { ComponentType } from "react";
import { CreativityAlternateUses } from "./d-alternate-uses";
import { CreativityBrainstormSim } from "./d-brainstorm-sim";
import { UnconsciousMaskedPriming } from "./d-masked-priming";
import { IntrospectionChoiceBlindness } from "./d-choice-blindness";
import { IntrospectionFlickerChange } from "./d-flicker-change";
import { ConsciousnessTheories } from "./d-consciousness-theories";
import { ConsciousnessAttentionalBlink } from "./d-attentional-blink";
import { MetacognitionLevels } from "./d-meta-levels";
import { MetacognitionCalibrationResolution } from "./d-calibration-resolution";
import { CalibrationGame } from "./d-calibration-game";
import { DunningKrugerNoise } from "./d-dunning-kruger-noise";

// Visuals registered by unit d of module 3. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "creativity-alternate-uses": CreativityAlternateUses,
  "creativity-brainstorm-sim": CreativityBrainstormSim,
  "unconscious-masked-priming": UnconsciousMaskedPriming,
  "introspection-choice-blindness": IntrospectionChoiceBlindness,
  "introspection-flicker-change": IntrospectionFlickerChange,
  "consciousness-theories-compared": ConsciousnessTheories,
  "consciousness-attentional-blink": ConsciousnessAttentionalBlink,
  "metacognition-two-levels": MetacognitionLevels,
  "metacognition-calibration-resolution": MetacognitionCalibrationResolution,
  "overconfidence-calibration-game": CalibrationGame,
  "overconfidence-dunning-kruger-noise": DunningKrugerNoise,
};
