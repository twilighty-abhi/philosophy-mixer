"use client";

import type { ComponentType } from "react";
import { EmotionAffectMap } from "./a-affect-map";
import { DopamineClaimChecker } from "./a-dopamine-claims";
import { EmotionEffectSizes } from "./a-effect-sizes";
import { FacialFeedbackReplication } from "./a-facial-feedback";
import { FearCircuit } from "./a-fear-circuit";
import { EmotionFaceLabelling } from "./a-face-labelling";
import { RegulationFlexibility } from "./a-flexibility-matcher";
import { RewardPredictionError } from "./a-prediction-error";
import { RegulationBrain } from "./a-regulation-brain";
import { RegulationTimeline } from "./a-regulation-timeline";
import { EmotionTheorySequencer } from "./a-theory-sequencer";
import { WantingLiking } from "./a-wanting-liking";

// Visuals registered by unit a of module 5. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "emotion-theory-sequencer": EmotionTheorySequencer,
  "emotion-face-labelling": EmotionFaceLabelling,
  "emotion-affect-map": EmotionAffectMap,
  "fear-conditioning-circuit": FearCircuit,
  "reward-prediction-error-learner": RewardPredictionError,
  "reward-wanting-liking": WantingLiking,
  "dopamine-claim-checker": DopamineClaimChecker,
  "emotion-effect-sizes": EmotionEffectSizes,
  "regulation-process-timeline": RegulationTimeline,
  "regulation-strategy-brain": RegulationBrain,
  "facial-feedback-replication": FacialFeedbackReplication,
  "regulation-flexibility-matcher": RegulationFlexibility,
};
