import { describe, expect, it } from "vitest";
import { defaultMapSpec, mapSpecSchema, parseMapSpec } from "@/domain/map-spec";

describe("mapSpecSchema", () => {
  it("parses defaults", () => {
    const s = parseMapSpec({});
    expect(s.minSize).toBe(120);
    expect(s.maxSize).toBe(120);
    expect(s.terrainBaseTerrain).toBe("GRASS");
    expect(s.goldMineObject).toBe("GOLD");
    expect(s.stoneMineObject).toBe("STONE");
    expect(s.forestTreeObject).toBe("FOREST_TREE");
  });

  it("rejects minSize > maxSize", () => {
    const r = mapSpecSchema.safeParse({
      ...defaultMapSpec,
      minSize: 200,
      maxSize: 100,
    });
    expect(r.success).toBe(false);
  });
});
