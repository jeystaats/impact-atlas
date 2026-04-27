import { Id } from "../../../convex/_generated/dataModel";
import type { PlanStatus, ImpactLevel } from "@/types";

// Re-export for backwards compatibility
export type { PlanStatus } from "@/types";

export interface LinkedModule {
  id: string;
  title: string;
  color: string;
}

export interface NormalizedActionPlan {
  id: string;
  convexId?: Id<"actionPlans">;
  title: string;
  description: string;
  status: PlanStatus;
  progress: number;
  dueDate: string;
  linkedModules: LinkedModule[];
  quickWinsCount: number;
  createdAt: string;
  priority: ImpactLevel;
}

export interface EditPlanData {
  id: Id<"actionPlans">;
  title: string;
  description?: string;
  priority: ImpactLevel;
  targetDate?: number;
  quickWinIds: Id<"quickWins">[];
  notes?: string;
}
