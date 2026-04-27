"use client";

import { EmptyState as BaseEmptyState } from "@/components/ui/EmptyState";

interface PlansEmptyStateProps {
  onCreatePlan?: () => void;
}

/**
 * Plans-specific EmptyState wrapper
 * Uses the shared EmptyState component with pre-configured content
 */
export function EmptyState({ onCreatePlan }: PlansEmptyStateProps) {
  return (
    <BaseEmptyState
      icon="layers"
      title="No Action Plans Yet"
      description="Action plans help you organize quick wins into comprehensive strategies. Create your first plan to start making measurable climate impact."
      action={
        onCreatePlan
          ? {
              label: "Create Your First Plan",
              onClick: onCreatePlan,
              icon: "plus",
            }
          : undefined
      }
    />
  );
}
