import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { cn, formatNumber, formatPercentage, timeAgo } from "./utils";

describe("utils", () => {
  describe("cn", () => {
    it("merges class names correctly", () => {
      expect(cn("foo", "bar")).toBe("foo bar");
    });

    it("handles conditional classes", () => {
      expect(cn("base", true && "included", false && "excluded")).toBe(
        "base included"
      );
    });

    it("merges Tailwind classes correctly", () => {
      expect(cn("p-4", "p-2")).toBe("p-2");
      expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
    });

    it("handles arrays of classes", () => {
      expect(cn(["foo", "bar"])).toBe("foo bar");
    });

    it("handles objects with conditional classes", () => {
      expect(cn({ foo: true, bar: false, baz: true })).toBe("foo baz");
    });

    it("handles empty inputs", () => {
      expect(cn()).toBe("");
      expect(cn("", "", "")).toBe("");
    });

    it("handles undefined and null values", () => {
      expect(cn("foo", undefined, null, "bar")).toBe("foo bar");
    });
  });

  describe("formatNumber", () => {
    it("formats small numbers without suffix", () => {
      expect(formatNumber(0)).toBe("0");
      expect(formatNumber(1)).toBe("1");
      expect(formatNumber(999)).toBe("999");
    });

    it("formats thousands with K suffix", () => {
      expect(formatNumber(1000)).toBe("1.0K");
      expect(formatNumber(1500)).toBe("1.5K");
      expect(formatNumber(10000)).toBe("10.0K");
      expect(formatNumber(999999)).toBe("1000.0K");
    });

    it("formats millions with M suffix", () => {
      expect(formatNumber(1000000)).toBe("1.0M");
      expect(formatNumber(1500000)).toBe("1.5M");
      expect(formatNumber(10000000)).toBe("10.0M");
    });

    it("handles edge cases at boundaries", () => {
      expect(formatNumber(999)).toBe("999");
      expect(formatNumber(1000)).toBe("1.0K");
      expect(formatNumber(999999)).toBe("1000.0K");
      expect(formatNumber(1000000)).toBe("1.0M");
    });
  });

  describe("formatPercentage", () => {
    it("formats whole numbers with one decimal place", () => {
      expect(formatPercentage(50)).toBe("50.0%");
      expect(formatPercentage(100)).toBe("100.0%");
      expect(formatPercentage(0)).toBe("0.0%");
    });

    it("formats decimal numbers correctly", () => {
      expect(formatPercentage(50.5)).toBe("50.5%");
      expect(formatPercentage(33.33)).toBe("33.3%");
      expect(formatPercentage(66.666)).toBe("66.7%");
    });

    it("handles negative values", () => {
      expect(formatPercentage(-10)).toBe("-10.0%");
      expect(formatPercentage(-5.5)).toBe("-5.5%");
    });
  });

  describe("timeAgo", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("returns 'Just now' for recent timestamps", () => {
      const now = Date.now();
      expect(timeAgo(now)).toBe("Just now");
      expect(timeAgo(now - 30000)).toBe("Just now"); // 30 seconds ago
      expect(timeAgo(now - 59000)).toBe("Just now"); // 59 seconds ago
    });

    it("returns minutes ago for timestamps within an hour", () => {
      const now = Date.now();
      expect(timeAgo(now - 60000)).toBe("1 min ago");
      expect(timeAgo(now - 120000)).toBe("2 min ago");
      expect(timeAgo(now - 3540000)).toBe("59 min ago");
    });

    it("returns hours ago for timestamps within a day", () => {
      const now = Date.now();
      expect(timeAgo(now - 3600000)).toBe("1h ago");
      expect(timeAgo(now - 7200000)).toBe("2h ago");
      expect(timeAgo(now - 82800000)).toBe("23h ago");
    });

    it("returns days ago for timestamps within a week", () => {
      const now = Date.now();
      expect(timeAgo(now - 86400000)).toBe("1d ago");
      expect(timeAgo(now - 172800000)).toBe("2d ago");
      expect(timeAgo(now - 518400000)).toBe("6d ago");
    });

    it("returns weeks ago for older timestamps", () => {
      const now = Date.now();
      expect(timeAgo(now - 604800000)).toBe("1w ago");
      expect(timeAgo(now - 1209600000)).toBe("2w ago");
    });

    it("accepts Date objects", () => {
      const now = new Date();
      expect(timeAgo(now)).toBe("Just now");

      const oneHourAgo = new Date(now.getTime() - 3600000);
      expect(timeAgo(oneHourAgo)).toBe("1h ago");
    });
  });
});
