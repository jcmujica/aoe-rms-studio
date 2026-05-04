import { describe, expect, it } from "vitest";
import { defaultMapSpec } from "@/domain/map-spec";
import {
  deriveRmsParamsFromSpec,
  previewPlayerLandBlobRadii,
} from "@/domain/spec-rms-derived";
import { toRmsString } from "@/rms/serialize";

describe("deriveRmsParamsFromSpec", () => {
  it("matches values embedded in toRmsString", () => {
    const spec = defaultMapSpec;
    const d = deriveRmsParamsFromSpec(spec);
    const rms = toRmsString(spec);
    expect(rms).toContain(`land_percent ${d.landPercentPlayerLands}`);
    expect(rms).toContain(`base_size ${d.playerBaseSize}`);
    expect(rms).toContain(`land_percent ${d.waterTerrainLandPercent}`);
    expect(rms).toContain(`create_elevation ${d.elevation.maxHeight}`);
    expect(rms).toMatch(/create_terrain\s+FOREST\s*\{[^}]*land_percent\s+35/);
    expect(rms).toMatch(/create_object\s+FOREST_TREE[\s\S]*?number_of_groups/);
  });

  it("preview blob radii grow with RMS land_percent and base_size", () => {
    const avg = (defaultMapSpec.minSize + defaultMapSpec.maxSize) / 2;
    const low = deriveRmsParamsFromSpec({ ...defaultMapSpec, landPercent: 20, playerLandBaseSize: 6 });
    const high = deriveRmsParamsFromSpec({ ...defaultMapSpec, landPercent: 90, playerLandBaseSize: 18 });
    const rLow = previewPlayerLandBlobRadii(low, avg);
    const rHigh = previewPlayerLandBlobRadii(high, avg);
    expect(rHigh.blobCore).toBeGreaterThan(rLow.blobCore);
    expect(rHigh.blobFalloff).toBeGreaterThan(rLow.blobFalloff);
  });
});
