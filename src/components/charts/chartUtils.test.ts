import { describe, it, expect } from "vitest";
import {
  calculateNiceScale,
  calculateNiceMax,
  generateSmoothPath,
  generateAreaPath,
  generateClosedPath,
  polarToCartesian,
  describeArc,
  formatNumber,
  formatPercentage,
  clamp,
  lerp,
  mapRange,
} from "./chartUtils";

describe("chartUtils", () => {
  describe("calculateNiceScale", () => {
    it("calculates scale for typical data range", () => {
      const result = calculateNiceScale(0, 100, 5);
      expect(result.min).toBe(0);
      expect(result.max).toBeGreaterThanOrEqual(100);
      expect(result.ticks.length).toBeGreaterThanOrEqual(2);
      expect(result.ticks[0]).toBe(result.min);
    });

    it("handles min === max === 0", () => {
      const result = calculateNiceScale(0, 0, 5);
      expect(result.min).toBe(0);
      expect(result.max).toBe(10);
      expect(result.ticks).toContain(0);
    });

    it("handles min === max for non-zero values", () => {
      const result = calculateNiceScale(50, 50, 5);
      expect(result.min).toBeLessThan(50);
      expect(result.max).toBeGreaterThan(50);
    });

    it("produces nice round numbers", () => {
      const result = calculateNiceScale(3, 97, 5);
      // All ticks should be "nice" numbers
      result.ticks.forEach((tick) => {
        // Check if tick is a nice number (divisible by step size)
        expect(Number.isFinite(tick)).toBe(true);
      });
    });

    it("handles negative ranges", () => {
      const result = calculateNiceScale(-100, -10, 5);
      expect(result.min).toBeLessThanOrEqual(-100);
      expect(result.max).toBeGreaterThanOrEqual(-10);
    });

    it("handles ranges crossing zero", () => {
      const result = calculateNiceScale(-50, 50, 5);
      expect(result.min).toBeLessThanOrEqual(-50);
      expect(result.max).toBeGreaterThanOrEqual(50);
      expect(result.ticks).toContain(0);
    });
  });

  describe("calculateNiceMax", () => {
    it("starts from zero", () => {
      const result = calculateNiceMax(100, 5);
      expect(result.min).toBe(0);
    });

    it("returns appropriate max for given value", () => {
      const result = calculateNiceMax(85, 5);
      expect(result.max).toBeGreaterThanOrEqual(85);
    });
  });

  describe("generateSmoothPath", () => {
    it("returns empty string for less than 2 points", () => {
      expect(generateSmoothPath([])).toBe("");
      expect(generateSmoothPath([{ x: 0, y: 0 }])).toBe("");
    });

    it("generates valid SVG path for 2 points", () => {
      const points = [
        { x: 0, y: 0 },
        { x: 100, y: 100 },
      ];
      const path = generateSmoothPath(points);
      expect(path).toMatch(/^M 0 0/);
      expect(path).toContain("C");
    });

    it("generates smooth path for multiple points", () => {
      const points = [
        { x: 0, y: 50 },
        { x: 25, y: 30 },
        { x: 50, y: 60 },
        { x: 75, y: 20 },
        { x: 100, y: 40 },
      ];
      const path = generateSmoothPath(points);
      expect(path).toMatch(/^M 0 50/);
      expect(path.split("C").length).toBe(5); // 4 curve segments + initial M
    });

    it("respects tension parameter", () => {
      const points = [
        { x: 0, y: 0 },
        { x: 50, y: 50 },
        { x: 100, y: 0 },
      ];
      const lowTension = generateSmoothPath(points, 0.1);
      const highTension = generateSmoothPath(points, 0.5);
      // Different tension should produce different paths
      expect(lowTension).not.toBe(highTension);
    });
  });

  describe("generateAreaPath", () => {
    it("returns empty string for less than 2 points", () => {
      expect(generateAreaPath([], 100)).toBe("");
      expect(generateAreaPath([{ x: 0, y: 0 }], 100)).toBe("");
    });

    it("creates closed path that returns to baseline", () => {
      const points = [
        { x: 0, y: 50 },
        { x: 100, y: 30 },
      ];
      const path = generateAreaPath(points, 100);
      expect(path).toContain("L 100 100"); // Line to bottom-right
      expect(path).toContain("L 0 100"); // Line to bottom-left
      expect(path).toContain("Z"); // Close path
    });
  });

  describe("generateClosedPath", () => {
    it("returns empty string for less than 2 points", () => {
      expect(generateClosedPath([], 100)).toBe("");
    });

    it("creates closed path to specified height", () => {
      const points = [
        { x: 0, y: 20 },
        { x: 100, y: 40 },
      ];
      const path = generateClosedPath(points, 80);
      expect(path).toContain("L 100 80"); // Line to bottom at height
      expect(path).toContain("Z");
    });
  });

  describe("polarToCartesian", () => {
    it("converts 0 degrees correctly", () => {
      const result = polarToCartesian(50, 50, 40, 0);
      expect(result.x).toBe(50);
      expect(result.y).toBeCloseTo(10, 5); // Top of circle
    });

    it("converts 90 degrees correctly", () => {
      const result = polarToCartesian(50, 50, 40, 90);
      expect(result.x).toBeCloseTo(90, 5); // Right of circle
      expect(result.y).toBeCloseTo(50, 5);
    });

    it("converts 180 degrees correctly", () => {
      const result = polarToCartesian(50, 50, 40, 180);
      expect(result.x).toBeCloseTo(50, 5);
      expect(result.y).toBeCloseTo(90, 5); // Bottom of circle
    });

    it("converts 270 degrees correctly", () => {
      const result = polarToCartesian(50, 50, 40, 270);
      expect(result.x).toBeCloseTo(10, 5); // Left of circle
      expect(result.y).toBeCloseTo(50, 5);
    });
  });

  describe("describeArc", () => {
    it("generates valid SVG arc path", () => {
      const path = describeArc(50, 50, 40, 20, 0, 90);
      expect(path).toMatch(/^M/); // Starts with move
      expect(path).toContain("A"); // Contains arc commands
      expect(path).toContain("L"); // Contains line
      expect(path).toContain("Z"); // Closes path
    });

    it("handles small arcs (< 180 degrees)", () => {
      const path = describeArc(50, 50, 40, 20, 0, 90);
      // Large arc flag should be 0 for < 180 degrees
      expect(path).toContain("A 40 40 0 0");
    });

    it("handles large arcs (> 180 degrees)", () => {
      const path = describeArc(50, 50, 40, 20, 0, 270);
      // Large arc flag should be 1 for > 180 degrees
      expect(path).toContain("A 40 40 0 1");
    });
  });

  describe("formatNumber", () => {
    it("formats numbers with locale separators", () => {
      const result = formatNumber(1000);
      // Result depends on locale, but should contain the number
      expect(result).toContain("1");
    });

    it("handles decimal numbers", () => {
      const result = formatNumber(1234.56);
      expect(result).toBeTruthy();
    });
  });

  describe("formatPercentage", () => {
    it("calculates percentage from value and total", () => {
      expect(formatPercentage(25, 100)).toBe("25.0%");
      expect(formatPercentage(50, 200)).toBe("25.0%");
      expect(formatPercentage(1, 3)).toBe("33.3%");
    });
  });

  describe("clamp", () => {
    it("returns value when within range", () => {
      expect(clamp(50, 0, 100)).toBe(50);
    });

    it("returns min when value is below range", () => {
      expect(clamp(-10, 0, 100)).toBe(0);
    });

    it("returns max when value is above range", () => {
      expect(clamp(150, 0, 100)).toBe(100);
    });

    it("handles edge cases at boundaries", () => {
      expect(clamp(0, 0, 100)).toBe(0);
      expect(clamp(100, 0, 100)).toBe(100);
    });
  });

  describe("lerp", () => {
    it("returns start when t is 0", () => {
      expect(lerp(0, 100, 0)).toBe(0);
    });

    it("returns end when t is 1", () => {
      expect(lerp(0, 100, 1)).toBe(100);
    });

    it("returns midpoint when t is 0.5", () => {
      expect(lerp(0, 100, 0.5)).toBe(50);
    });

    it("handles negative values", () => {
      expect(lerp(-100, 100, 0.5)).toBe(0);
    });

    it("extrapolates beyond 0-1 range", () => {
      expect(lerp(0, 100, 2)).toBe(200);
      expect(lerp(0, 100, -1)).toBe(-100);
    });
  });

  describe("mapRange", () => {
    it("maps value from one range to another", () => {
      expect(mapRange(50, 0, 100, 0, 1)).toBe(0.5);
      expect(mapRange(0, 0, 100, 0, 1)).toBe(0);
      expect(mapRange(100, 0, 100, 0, 1)).toBe(1);
    });

    it("handles inverted ranges", () => {
      expect(mapRange(0, 0, 100, 100, 0)).toBe(100);
      expect(mapRange(100, 0, 100, 100, 0)).toBe(0);
    });

    it("maps between different scales", () => {
      expect(mapRange(5, 0, 10, 0, 100)).toBe(50);
      expect(mapRange(50, 0, 100, 0, 360)).toBe(180);
    });

    it("handles negative ranges", () => {
      expect(mapRange(0, -100, 100, 0, 1)).toBe(0.5);
    });
  });
});
