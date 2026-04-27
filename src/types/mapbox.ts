/**
 * Mapbox GL Layer Type Definitions
 *
 * These types provide proper typing for react-map-gl Layer components,
 * eliminating the need for `as any` type assertions.
 *
 * The react-map-gl Layer component has complex types that don't always
 * align perfectly with Mapbox GL JS specs, so we define our own types
 * that work with the spread operator pattern we use.
 */

// Expression types for Mapbox style specifications
export type Expression = (string | number | boolean | Expression)[];

// =============================================================================
// HEATMAP LAYER
// =============================================================================

export interface HeatmapLayerStyle {
  id: string;
  type: "heatmap";
  source?: string;
  filter?: Expression;
  paint?: {
    "heatmap-weight"?: number | Expression;
    "heatmap-intensity"?: number | Expression;
    "heatmap-color"?: Expression;
    "heatmap-radius"?: number | Expression;
    "heatmap-opacity"?: number | Expression;
  };
  layout?: {
    visibility?: "visible" | "none";
  };
  minzoom?: number;
  maxzoom?: number;
}

// =============================================================================
// CIRCLE LAYER
// =============================================================================

export interface CircleLayerStyle {
  id: string;
  type: "circle";
  source?: string;
  filter?: Expression;
  paint?: {
    "circle-color"?: string | Expression;
    "circle-radius"?: number | Expression;
    "circle-stroke-width"?: number | Expression;
    "circle-stroke-color"?: string | Expression;
    "circle-opacity"?: number | Expression;
    "circle-stroke-opacity"?: number | Expression;
    "circle-blur"?: number | Expression;
    "circle-translate"?: [number, number] | Expression;
  };
  layout?: {
    visibility?: "visible" | "none";
    "circle-sort-key"?: number | Expression;
  };
  minzoom?: number;
  maxzoom?: number;
}

// =============================================================================
// SYMBOL LAYER
// =============================================================================

export interface SymbolLayerStyle {
  id: string;
  type: "symbol";
  source?: string;
  filter?: Expression;
  layout?: {
    "text-field"?: string | Expression;
    "text-font"?: string[];
    "text-size"?: number | Expression;
    "text-anchor"?: "center" | "left" | "right" | "top" | "bottom" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
    "text-offset"?: [number, number] | Expression;
    "icon-image"?: string | Expression;
    "icon-size"?: number | Expression;
    visibility?: "visible" | "none";
  };
  paint?: {
    "text-color"?: string | Expression;
    "text-halo-color"?: string | Expression;
    "text-halo-width"?: number | Expression;
    "icon-color"?: string | Expression;
    "icon-opacity"?: number | Expression;
  };
  minzoom?: number;
  maxzoom?: number;
}

// =============================================================================
// FILL LAYER
// =============================================================================

export interface FillLayerStyle {
  id: string;
  type: "fill";
  source?: string;
  filter?: Expression;
  paint?: {
    "fill-color"?: string | Expression;
    "fill-opacity"?: number | Expression;
    "fill-outline-color"?: string | Expression;
    "fill-antialias"?: boolean;
    "fill-translate"?: [number, number] | Expression;
  };
  layout?: {
    visibility?: "visible" | "none";
    "fill-sort-key"?: number | Expression;
  };
  minzoom?: number;
  maxzoom?: number;
}

// =============================================================================
// LINE LAYER
// =============================================================================

export interface LineLayerStyle {
  id: string;
  type: "line";
  source?: string;
  filter?: Expression;
  paint?: {
    "line-color"?: string | Expression;
    "line-width"?: number | Expression;
    "line-opacity"?: number | Expression;
    "line-dasharray"?: number[];
    "line-gap-width"?: number | Expression;
    "line-blur"?: number | Expression;
    "line-translate"?: [number, number] | Expression;
  };
  layout?: {
    "line-cap"?: "butt" | "round" | "square";
    "line-join"?: "bevel" | "round" | "miter";
    visibility?: "visible" | "none";
    "line-sort-key"?: number | Expression;
  };
  minzoom?: number;
  maxzoom?: number;
}

// =============================================================================
// RASTER LAYER
// =============================================================================

export interface RasterLayerStyle {
  id: string;
  type: "raster";
  source?: string;
  paint?: {
    "raster-opacity"?: number | Expression;
    "raster-brightness-min"?: number;
    "raster-brightness-max"?: number;
    "raster-contrast"?: number;
    "raster-saturation"?: number;
    "raster-hue-rotate"?: number;
    "raster-fade-duration"?: number;
  };
  layout?: {
    visibility?: "visible" | "none";
  };
  minzoom?: number;
  maxzoom?: number;
}

// =============================================================================
// UNION TYPE
// =============================================================================

export type MapLayerStyle =
  | HeatmapLayerStyle
  | CircleLayerStyle
  | SymbolLayerStyle
  | FillLayerStyle
  | LineLayerStyle
  | RasterLayerStyle;

// =============================================================================
// TYPE GUARDS
// =============================================================================

export function isHeatmapLayer(layer: MapLayerStyle): layer is HeatmapLayerStyle {
  return layer.type === "heatmap";
}

export function isCircleLayer(layer: MapLayerStyle): layer is CircleLayerStyle {
  return layer.type === "circle";
}

export function isFillLayer(layer: MapLayerStyle): layer is FillLayerStyle {
  return layer.type === "fill";
}

export function isLineLayer(layer: MapLayerStyle): layer is LineLayerStyle {
  return layer.type === "line";
}
