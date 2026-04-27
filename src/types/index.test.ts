import { describe, it, expect } from "vitest";
import { toUiModule, toUiCity, toUiHotspot } from "./index";
import type { DbModule, DbCity, DbHotspot, AIInsight, QuickWin } from "./index";
import type { Id } from "../../convex/_generated/dataModel";

// Mock IDs for testing
const mockModuleId = "modules123" as Id<"modules">;
const mockCityId = "cities123" as Id<"cities">;
const mockHotspotId = "hotspots123" as Id<"hotspots">;

describe("Type conversion helpers", () => {
  describe("toUiModule", () => {
    const mockDbModule: DbModule = {
      _id: mockModuleId,
      _creationTime: Date.now(),
      slug: "urban-heat",
      name: "Urban Heat Islands",
      description: "Monitor and mitigate urban heat",
      icon: "Thermometer",
      color: "#EF4444",
      status: "active",
      metrics: [
        { label: "Temperature", unit: "°C" },
        { label: "Coverage", unit: "%" },
      ],
      dataSources: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    it("converts DbModule to UI Module correctly", () => {
      const result = toUiModule(mockDbModule);

      expect(result.id).toBe("urban-heat");
      expect(result.title).toBe("Urban Heat Islands");
      expect(result.description).toBe("Monitor and mitigate urban heat");
      expect(result.icon).toBe("Thermometer");
      expect(result.color).toBe("#EF4444");
      expect(result.status).toBe("active");
    });

    it("converts metrics correctly", () => {
      const result = toUiModule(mockDbModule);

      expect(result.metrics).toHaveLength(2);
      expect(result.metrics[0].label).toBe("Temperature");
      expect(result.metrics[0].unit).toBe("°C");
      expect(result.metrics[0].value).toBe(0); // Default value
    });

    it("uses provided quickWinsCount", () => {
      const result = toUiModule(mockDbModule, 15);
      expect(result.quickWinsCount).toBe(15);
    });

    it("defaults quickWinsCount to 0", () => {
      const result = toUiModule(mockDbModule);
      expect(result.quickWinsCount).toBe(0);
    });
  });

  describe("toUiCity", () => {
    const mockDbCity: DbCity = {
      _id: mockCityId,
      _creationTime: Date.now(),
      slug: "amsterdam",
      name: "Amsterdam",
      country: "Netherlands",
      population: 872000,
      coordinates: { lat: 52.3676, lng: 4.9041 },
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    it("converts DbCity to UI City correctly", () => {
      const result = toUiCity(mockDbCity);

      expect(result.id).toBe("amsterdam");
      expect(result.name).toBe("Amsterdam");
      expect(result.country).toBe("Netherlands");
      expect(result.population).toBe(872000);
    });

    it("preserves coordinates", () => {
      const result = toUiCity(mockDbCity);

      expect(result.coordinates.lat).toBe(52.3676);
      expect(result.coordinates.lng).toBe(4.9041);
    });
  });

  describe("toUiHotspot", () => {
    const mockDbHotspot: DbHotspot = {
      _id: mockHotspotId,
      _creationTime: Date.now(),
      moduleId: mockModuleId,
      cityId: mockCityId,
      name: "Central Station Heat Zone",
      description: "High temperature area near central station",
      coordinates: { lat: 52.379, lng: 4.9 },
      severity: "high",
      neighborhood: "Centrum",
      address: "Stationsplein 1",
      dataPoints: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    it("converts DbHotspot to UI Hotspot correctly", () => {
      const result = toUiHotspot(mockDbHotspot, "urban-heat");

      expect(result.id).toBe(mockHotspotId);
      expect(result.moduleId).toBe("urban-heat");
      expect(result.title).toBe("Central Station Heat Zone");
      expect(result.description).toBe(
        "High temperature area near central station"
      );
      expect(result.severity).toBe("high");
    });

    it("converts location correctly with address", () => {
      const result = toUiHotspot(mockDbHotspot, "urban-heat");

      expect(result.location.lat).toBe(52.379);
      expect(result.location.lng).toBe(4.9);
      expect(result.location.name).toBe("Stationsplein 1");
    });

    it("uses neighborhood when address is missing", () => {
      const hotspotWithoutAddress = {
        ...mockDbHotspot,
        address: undefined,
      };
      const result = toUiHotspot(hotspotWithoutAddress, "urban-heat");

      expect(result.location.name).toBe("Centrum");
    });

    it("uses 'Unknown location' when both address and neighborhood are missing", () => {
      const hotspotWithoutLocation = {
        ...mockDbHotspot,
        address: undefined,
        neighborhood: undefined,
      };
      const result = toUiHotspot(hotspotWithoutLocation, "urban-heat");

      expect(result.location.name).toBe("Unknown location");
    });

    it("includes AI insights when provided", () => {
      const mockInsights: AIInsight[] = [
        {
          id: "insight1",
          type: "recommendation",
          title: "Add green spaces",
          description: "Increase vegetation cover",
          confidence: 0.85,
          dataSource: "satellite",
        },
      ];

      const result = toUiHotspot(mockDbHotspot, "urban-heat", mockInsights);

      expect(result.aiInsights).toHaveLength(1);
      expect(result.aiInsights[0].title).toBe("Add green spaces");
    });

    it("includes actions when provided", () => {
      const mockActions: QuickWin[] = [
        {
          id: "qw1",
          moduleId: "urban-heat",
          title: "Plant trees",
          description: "Add tree coverage",
          impact: "high",
          effort: "medium",
          priority: 1,
        },
      ];

      const result = toUiHotspot(
        mockDbHotspot,
        "urban-heat",
        [],
        mockActions
      );

      expect(result.actions).toHaveLength(1);
      expect(result.actions[0].title).toBe("Plant trees");
    });

    it("defaults to empty arrays for insights and actions", () => {
      const result = toUiHotspot(mockDbHotspot, "urban-heat");

      expect(result.aiInsights).toEqual([]);
      expect(result.actions).toEqual([]);
    });
  });
});
