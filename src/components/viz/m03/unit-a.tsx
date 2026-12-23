"use client";

import type { ComponentType } from "react";
import { AttentionFilterModels } from "./a-attention-filter";
import { PerceptualLoadSpillover } from "./a-load-spillover";
import { ChangeBlindnessFlicker } from "./a-flicker";
import { DualTaskCost } from "./a-dual-task";
import { MiniAttentionNetworkTest } from "./a-mini-ant";
import { DigitSpanChunking } from "./a-digit-span";
import { SerialPositionCurve } from "./a-serial-position";
import { WorkingMemoryModel } from "./a-wm-model";
import { SlotsVersusResources } from "./a-slots-resources";
import { NBackTask } from "./a-n-back";
import { CognitiveLoadMakeover } from "./a-load-makeover";
import { HMLesionExplorer } from "./a-hm-explorer";
import { MemorySystemsTree } from "./a-memory-tree";
import { LevelsOfProcessingDemo } from "./a-levels-processing";

// Visuals registered by unit a of module 3. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "attention-filter-models": AttentionFilterModels,
  "attention-load-spillover": PerceptualLoadSpillover,
  "change-blindness-flicker": ChangeBlindnessFlicker,
  "attention-dual-task-cost": DualTaskCost,
  "attention-network-mini-ant": MiniAttentionNetworkTest,
  "memory-digit-span-chunking": DigitSpanChunking,
  "memory-serial-position-curve": SerialPositionCurve,
  "working-memory-model-explorer": WorkingMemoryModel,
  "working-memory-slots-vs-resources": SlotsVersusResources,
  "working-memory-n-back": NBackTask,
  "cognitive-load-makeover": CognitiveLoadMakeover,
  "memory-hm-lesion-explorer": HMLesionExplorer,
  "memory-systems-tree": MemorySystemsTree,
  "memory-levels-of-processing": LevelsOfProcessingDemo,
};
