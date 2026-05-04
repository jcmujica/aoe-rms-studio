import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { deriveRmsParamsFromSpec } from "@/domain/spec-rms-derived";

export function emitElevationGenerationSection(studio: RmsStudioModel): string {
  const spec = studio.core;
  const d = deriveRmsParamsFromSpec(spec);
  const verbatim = studio.sectionVerbatim.elevationGeneration.trim();

  let inner = `create_elevation ${d.elevation.maxHeight} {
  base_terrain ${d.baseTerrain}
  number_of_tiles ${d.elevation.numberOfTiles}
  number_of_clumps ${d.elevation.numberOfClumps}
  set_scale_by_groups
  spacing 10
  enable_balanced_elevation
}`;
  if (verbatim) inner += `\n${verbatim}\n`;

  return `<ELEVATION_GENERATION>
${inner}
`.trimEnd() + "\n";
}
