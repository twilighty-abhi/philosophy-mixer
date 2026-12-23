"use client";

import type { ComponentType } from "react";
import { FalseBeliefStepper } from "./c-false-belief";
import { OtherMindsQuestionSorter } from "./c-question-sorter";
import { MirrorTestSpecies } from "./c-mirror-species";
import { MarkTestControls } from "./c-mark-controls";
import { SentienceEvidenceTable } from "./c-sentience-table";
import { TuringTestFraming } from "./c-turing-framing";
import { ElizaMini } from "./c-eliza-mini";
import { ChineseRoomWalkthrough } from "./c-chinese-room";
import { ChineseRoomReplies } from "./c-room-replies";
import { MachineIndicatorChecklist } from "./c-indicator-checklist";

// Visuals registered by unit c of module 10. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "other-minds-false-belief-stepper": FalseBeliefStepper,
  "other-minds-question-sorter": OtherMindsQuestionSorter,
  "animal-mirror-test-species": MirrorTestSpecies,
  "animal-mark-test-controls": MarkTestControls,
  "animal-sentience-evidence-table": SentienceEvidenceTable,
  "turing-test-framing": TuringTestFraming,
  "turing-eliza-mini-chatbot": ElizaMini,
  "chinese-room-walkthrough": ChineseRoomWalkthrough,
  "chinese-room-replies": ChineseRoomReplies,
  "machine-consciousness-indicator-checklist": MachineIndicatorChecklist,
};
