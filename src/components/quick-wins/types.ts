import { Id } from "../../../convex/_generated/dataModel";
import type { ImpactLevel, EffortLevel } from "@/types";

// Re-export for backwards compatibility
export type { ImpactLevel, EffortLevel } from "@/types";

export interface NormalizedQuickWin {
  id: string;
  convexId?: Id<"quickWins">;
  title: string;
  description: string;
  moduleId: string;
  impact: ImpactLevel;
  effort: EffortLevel;
  estimatedDays: number;
  tags: string[];
}

export interface NormalizedModule {
  id: string;
  title: string;
  color: string;
  quickWinsCount: number;
}

export interface QuickWinStats {
  total: number;
  highImpact: number;
  aiGenerated: number;
  completed: number;
}
