import { describe, expect, it } from "vitest";
import { defaultRmsStudioModel, mergeRmsStudioPatch } from "@/domain/rms-studio-model";
import { emitRms } from "@/rms/emit";
import { importRmsToStudio } from "@/rms/import-studio";
import { toRmsString } from "@/rms/serialize";
import { parseRmsToMapSpec } from "@/rms/parse";

describe("emitRms / studio model", () => {
  it("defaults match legacy toRmsString()", () => {
    const studio = defaultRmsStudioModel;
    expect(emitRms(studio).replace(/\r\n/g, "\n")).toBe(toRmsString(studio.core).replace(/\r\n/g, "\n"));
  });

  it("inserts CLIFF and CONNECTION in guide order before TERRAIN", () => {
    const studio = mergeRmsStudioPatch(defaultRmsStudioModel, {
      cliffGenerationEnabled: true,
      sectionVerbatim: {
        ...defaultRmsStudioModel.sectionVerbatim,
        cliffGeneration: "test_cliff_directive 1",
        connectionGeneration: "# connection line",
      },
    });
    const text = emitRms(studio);
    const cliff = text.indexOf("<CLIFF_GENERATION>");
    const conn = text.indexOf("<CONNECTION_GENERATION>");
    const terr = text.indexOf("<TERRAIN_GENERATION>");
    expect(cliff).toBeGreaterThan(-1);
    expect(terr).toBeGreaterThan(cliff);
    expect(conn).toBeGreaterThan(terr);
  });

  it("import preserves file append and connection body", () => {
    const studio = mergeRmsStudioPatch(defaultRmsStudioModel, {
      sectionVerbatim: {
        ...defaultRmsStudioModel.sectionVerbatim,
        connectionGeneration: "direct_connect 10",
      },
      fileAppendAfterObjects: "<LINKING_GENERATION>\n#x 1\n",
    });

    const composed = emitRms(studio);
    const back = importRmsToStudio(composed, defaultRmsStudioModel);

    expect(back.fileAppendAfterObjects.trim()).toBe("<LINKING_GENERATION>\n#x 1");
    expect(back.sectionVerbatim.connectionGeneration).toContain("direct_connect");
  });

  it("imports extra create_terrain as list", () => {
    const raw = `
<PLAYER_SETUP>
random_placement

<LAND_GENERATION>
base_terrain GRASS
create_player_lands {
  terrain_type GRASS
  land_percent 75
  base_size 9
}

<ELEVATION_GENERATION>
create_elevation 8 {
  base_terrain GRASS
  number_of_tiles 100
  number_of_clumps 6
  set_scale_by_groups
  spacing 10
  enable_balanced_elevation
}

<TERRAIN_GENERATION>
create_terrain WATER {
  base_terrain GRASS
  land_percent 15
}
create_terrain SNOW {
  base_terrain SNOW
  land_percent 5
}

<OBJECTS_GENERATION>
create_object GOLD {
  number_of_objects 1
  number_of_groups 4
}
`;
    const st = importRmsToStudio(raw, defaultRmsStudioModel);
    expect(st.extraTerrainBlocks.some((b) => b.includes("SNOW"))).toBe(true);
    expect(parseRmsToMapSpec(raw, defaultRmsStudioModel.core).landPercent).toBe(75);
  });
});
