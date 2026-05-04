import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { deriveRmsParamsFromSpec } from "@/domain/spec-rms-derived";

export function emitTerrainGenerationSection(studio: RmsStudioModel): string {
  const spec = studio.core;
  const d = deriveRmsParamsFromSpec(spec);

  const forestTerrainBlock =
    d.forestTerrainLandPercent > 0
      ? `
create_terrain FOREST {
  base_terrain ${d.forestTerrainBase}
  land_percent ${d.forestTerrainLandPercent}
  number_of_clumps ${d.forestNumberOfClumps}
  clumping_factor ${d.forestClumpingFactor}
  set_avoid_player_start_areas 12
  spacing_to_specific_terrain WATER 6
}`
      : "";

  const extraBlocks = studio.extraTerrainBlocks
    .map((block) => (block.endsWith("\n") ? block : `${block}\n`))
    .join("");

  const verbatim = studio.sectionVerbatim.terrainGeneration.trim();

  let inner =
    `create_terrain WATER {
  base_terrain ${d.baseTerrain}
  land_percent ${d.waterTerrainLandPercent}
}${forestTerrainBlock}` + (extraBlocks ? `\n${extraBlocks}` : "");

  if (verbatim) inner += `\n${verbatim}\n`;

  return `<TERRAIN_GENERATION>
${inner.trim()}
`.trimEnd() + "\n";
}
