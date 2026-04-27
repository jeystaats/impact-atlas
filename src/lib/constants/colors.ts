/**
 * Centralized Color Constants
 * Single source of truth for severity, impact, and module colors
 */

import type { Severity, ImpactLevel } from "@/types";

// =============================================================================
// SEVERITY COLORS
// =============================================================================

/** Severity colors for hex values (maps, charts) */
export const SEVERITY_COLORS: Record<Severity, string> = {
  low: "#10B981", // Emerald
  medium: "#F59E0B", // Amber
  high: "#F97316", // Orange
  critical: "#EF4444", // Red
} as const;

/** Severity background colors (for badges, highlights) */
export const SEVERITY_BG_COLORS: Record<Severity, string> = {
  low: "#D1FAE5",
  medium: "#FEF3C7",
  high: "#FED7AA",
  critical: "#FEE2E2",
} as const;

/** Severity text colors (for badge text) */
export const SEVERITY_TEXT_COLORS: Record<Severity, string> = {
  low: "#065F46",
  medium: "#92400E",
  high: "#9A3412",
  critical: "#991B1B",
} as const;

/** Tailwind class mappings for severity badges */
export const SEVERITY_BADGE_CLASSES: Record<
  Severity,
  { bg: string; text: string }
> = {
  low: { bg: "bg-emerald-500/15", text: "text-emerald-400" },
  medium: { bg: "bg-amber-500/15", text: "text-amber-400" },
  high: { bg: "bg-orange-500/15", text: "text-orange-400" },
  critical: { bg: "bg-red-500/15", text: "text-red-400" },
} as const;

/** Tailwind class mappings for severity in light mode */
export const SEVERITY_BADGE_CLASSES_LIGHT: Record<
  Severity,
  { bg: string; text: string }
> = {
  low: { bg: "bg-emerald-100", text: "text-emerald-800" },
  medium: { bg: "bg-amber-100", text: "text-amber-800" },
  high: { bg: "bg-orange-100", text: "text-orange-800" },
  critical: { bg: "bg-red-100", text: "text-red-800" },
} as const;

// =============================================================================
// IMPACT/EFFORT COLORS
// =============================================================================

/** Impact level colors */
export const IMPACT_COLORS: Record<ImpactLevel, string> = {
  low: SEVERITY_COLORS.low,
  medium: SEVERITY_COLORS.medium,
  high: SEVERITY_COLORS.high,
} as const;

/** Impact badge styles with bg and text colors */
export const IMPACT_BADGE_STYLES: Record<
  ImpactLevel,
  { bg: string; text: string }
> = {
  high: { bg: "rgba(16, 185, 129, 0.15)", text: "#10B981" },
  medium: { bg: "rgba(245, 158, 11, 0.15)", text: "#F59E0B" },
  low: { bg: "rgba(107, 114, 128, 0.15)", text: "#6B7280" },
} as const;

// =============================================================================
// MODULE COLORS
// =============================================================================

/** Colors for each environmental module */
export const MODULE_COLORS: Record<string, string> = {
  "urban-heat": "#EF4444", // Red
  "coastal-plastic": "#3B82F6", // Blue
  "ocean-plastic": "#0EA5E9", // Sky blue
  "port-emissions": "#8B5CF6", // Purple
  biodiversity: "#22C55E", // Green
  restoration: "#10B981", // Emerald
} as const;

/** Module color classes (Tailwind) */
export const MODULE_COLOR_CLASSES: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  "urban-heat": {
    bg: "bg-red-500/15",
    text: "text-red-400",
    border: "border-red-500/30",
  },
  "coastal-plastic": {
    bg: "bg-blue-500/15",
    text: "text-blue-400",
    border: "border-blue-500/30",
  },
  "ocean-plastic": {
    bg: "bg-sky-500/15",
    text: "text-sky-400",
    border: "border-sky-500/30",
  },
  "port-emissions": {
    bg: "bg-purple-500/15",
    text: "text-purple-400",
    border: "border-purple-500/30",
  },
  biodiversity: {
    bg: "bg-green-500/15",
    text: "text-green-400",
    border: "border-green-500/30",
  },
  restoration: {
    bg: "bg-emerald-500/15",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
  },
} as const;

// =============================================================================
// CHART COLORS
// =============================================================================

/** Standard chart color palette */
export const CHART_COLORS = {
  primary: "#3B82F6",
  secondary: "#10B981",
  tertiary: "#8B5CF6",
  quaternary: "#F59E0B",
  danger: "#EF4444",
  neutral: "#6B7280",
} as const;

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get severity color with optional opacity
 */
export function getSeverityColor(
  severity: Severity,
  opacity: number = 1
): string {
  const color = SEVERITY_COLORS[severity];
  if (opacity === 1) return color;

  // Convert hex to rgba
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

/**
 * Get module color with fallback
 */
export function getModuleColor(moduleSlug: string): string {
  return MODULE_COLORS[moduleSlug] ?? "#6B7280";
}
