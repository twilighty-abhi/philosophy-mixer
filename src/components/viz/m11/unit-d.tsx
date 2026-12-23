"use client";

import type { ComponentType } from "react";
import { CravingChain } from "./d-craving-chain";
import { MindfulnessEvidence } from "./d-mindfulness-evidence";
import { TwoMinutePractice } from "./d-two-minute-practice";
import { SelfTraditions } from "./d-self-traditions";
import { ExperienceMachine } from "./d-experience-machine";
import { TerrorManagementEvidence } from "./d-terror-management";
import { MoneyHappiness } from "./d-money-happiness";
import { GoodLifeSort } from "./d-good-life-sort";

// Visuals registered by unit d of module 11. Names are quoted kebab-case and must be unique across the app.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const unit: Record<string, ComponentType<any>> = {
  "buddhist-craving-chain": CravingChain,
  "mindfulness-trial-evidence": MindfulnessEvidence,
  "mindfulness-two-minute-practice": TwoMinutePractice,
  "self-traditions-compared": SelfTraditions,
  "experience-machine-choice": ExperienceMachine,
  "terror-management-replication": TerrorManagementEvidence,
  "income-happiness-curves": MoneyHappiness,
  "good-life-values-sort": GoodLifeSort,
};
