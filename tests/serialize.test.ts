import { describe, expect, it } from "vitest";
import { defaultMapSpec, parseMapSpec } from "@/domain/map-spec";
import { parseRmsToMapSpec } from "@/rms/parse";
import { toRmsString } from "@/rms/serialize";

describe("toRmsString", () => {
  it("uses guide section headers and PLAYER_SETUP skeleton before land", () => {
    const spec = parseMapSpec({ name: "Block order", minSize: 100, maxSize: 100 });
    const rms = toRmsString(spec);
    const pi = rms.indexOf("<PLAYER_SETUP>");
    const li = rms.indexOf("<LAND_GENERATION>");
    const ei = rms.indexOf("<ELEVATION_GENERATION>");
    const ti = rms.indexOf("<TERRAIN_GENERATION>");
    const oi = rms.indexOf("<OBJECTS_GENERATION>");
    expect(pi).toBeGreaterThanOrEqual(0);
    expect(li).toBeGreaterThan(pi);
    expect(ei).toBeGreaterThan(li);
    expect(ti).toBeGreaterThan(ei);
    expect(oi).toBeGreaterThan(ti);
    expect(rms).toMatch(/<PLAYER_SETUP>[\s\S]*random_placement/);
  });

  it("emits create_player_lands with terrain_type, land_percent, base_size (no legacy grass_land / player_land)", () => {
    const rms = toRmsString(defaultMapSpec);
    expect(rms).not.toMatch(/grass_land|player_land\b/);
    expect(rms).toMatch(
      /create_player_lands\s*\{[\s\S]*?terrain_type\s+\w+\s+land_percent\s+\d+\s+base_size\s+\d+\s*\}/,
    );
    expect(rms).toMatch(/<LAND_GENERATION>[\s\S]*base_terrain\s+GRASS/);
  });

  it("uses create_elevation MaxHeight { … } with guide attributes, not elevation_bias", () => {
    const rms = toRmsString(defaultMapSpec);
    expect(rms).toMatch(/create_elevation\s+\d+\s*\{/);
    expect(rms).toContain("enable_balanced_elevation");
    expect(rms).not.toContain("elevation_bias");
    expect(rms).not.toContain("based_on_table");
  });

  it("uses create_terrain WATER { base_terrain … land_percent … } in TERRAIN_GENERATION", () => {
    const rms = toRmsString(parseMapSpec({ ...defaultMapSpec, waterMixPercent: 22 }));
    expect(rms).toMatch(/<TERRAIN_GENERATION>[\s\S]*create_terrain\s+WATER\s*\{[^}]*land_percent\s+22/);
  });

  it("emits create_terrain FOREST + grouped straggler tree when density > 0", () => {
    const rms = toRmsString(
      parseMapSpec({ ...defaultMapSpec, forestDensityPercent: 50, forestTreeObject: "OAKTREE" }),
    );
    expect(rms).toMatch(/create_terrain\s+FOREST\s*\{[^}]*land_percent\s+50/);
    expect(rms).toMatch(/create_object\s+OAKTREE[\s\S]*number_of_objects\s+[3-9]/);
    expect(rms).toMatch(/number_of_groups\s+\d+/);
    expect(rms).toContain("set_loose_grouping");
  });

  it("omits forest terrain/objects when density is 0", () => {
    const rms = toRmsString(parseMapSpec({ ...defaultMapSpec, forestDensityPercent: 0 }));
    expect(rms).not.toMatch(/create_terrain\s+FOREST\b/);
    expect(rms).not.toContain("set_loose_grouping");
  });

  it("includes defines and object_generation pattern", () => {
    const spec = parseMapSpec({ name: "Test", minSize: 100, maxSize: 100 });
    const rms = toRmsString(spec);
    expect(rms).toContain("#define MIN_SIZE 100");
    expect(rms).toContain("#define MAX_SIZE 100");
    expect(rms).toContain("<OBJECTS_GENERATION>");
    expect(rms).toMatch(/create_object\s+GOLD\b/);
    expect(rms).toMatch(/number_of_groups\s+\d+/);
  });

  it("round-trips core fields through parseRmsToMapSpec", () => {
    const spec = parseMapSpec({
      ...defaultMapSpec,
      minSize: 90,
      maxSize: 90,
      landPercent: 80,
      playerLandBaseSize: 10,
      forestDensityPercent: 20,
      forestTreeObject: "PINETREE",
      goldMineObject: "GOLD_MINE",
      stoneMineObject: "STONE_MINE",
      goldAbundancePercent: 30,
      stoneAbundancePercent: 25,
      waterMixPercent: 40,
      elevationStrengthPercent: 60,
    });
    const rms = toRmsString(spec);
    const back = parseRmsToMapSpec(rms, defaultMapSpec);
    expect(back.minSize).toBe(90);
    expect(back.maxSize).toBe(90);
    expect(back.landPercent).toBe(80);
    expect(back.playerLandBaseSize).toBe(10);
    expect(back.forestDensityPercent).toBe(20);
    expect(back.goldMineObject).toBe("GOLD_MINE");
    expect(back.stoneMineObject).toBe("STONE_MINE");
    expect(back.forestTreeObject).toBe("PINETREE");
    /** Mine groups invert with rounding — stay near originals */
    expect(Math.abs(back.goldAbundancePercent - spec.goldAbundancePercent)).toBeLessThanOrEqual(
      4,
    );
    expect(Math.abs(back.stoneAbundancePercent - spec.stoneAbundancePercent)).toBeLessThanOrEqual(
      6,
    );
    expect(back.waterMixPercent).toBe(40);
    expect(back.elevationStrengthPercent).toBe(60);
  });
});
