"use client";

import type { ComponentType } from "react";
import { InterferenceDecay } from "./b-interference-decay";
import { RifParadigm } from "./b-rif-paradigm";
import { DrmLab } from "./b-drm-lab";
import { FalseMemoryDefinitions } from "./b-false-memory-definitions";
import { FlashbulbConfidence } from "./b-flashbulb-confidence";
import { ClassicalConditioning } from "./b-classical-conditioning";
import { Contingency } from "./b-contingency";
import { ReinforcementSchedules } from "./b-reinforcement-schedules";
import { ConsequenceMatrix } from "./b-consequence-matrix";
import { FourProcesses } from "./b-four-processes";

// Visuals registered by unit b of module 3. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "forgetting-interference-vs-decay": InterferenceDecay,
  "forgetting-rif-paradigm": RifParadigm,
  "drm-false-memory-lab": DrmLab,
  "false-memory-definition-grid": FalseMemoryDefinitions,
  "flashbulb-confidence-vs-consistency": FlashbulbConfidence,
  "classical-conditioning-simulator": ClassicalConditioning,
  "conditioning-contingency-explorer": Contingency,
  "operant-reinforcement-schedules": ReinforcementSchedules,
  "operant-consequence-sorter": ConsequenceMatrix,
  "observational-four-processes": FourProcesses,
};
