import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { deriveRmsParamsFromSpec } from "@/domain/spec-rms-derived";

export function emitLandGenerationSection(studio: RmsStudioModel): string {
  const spec = studio.core;
  const d = deriveRmsParamsFromSpec(spec);
  const pc = d.landPercentPlayerLands;
  const baseSize = d.playerBaseSize;
  const verbatim = studio.sectionVerbatim.landGeneration.trim();

  let inner = `base_terrain ${d.baseTerrain}
create_player_lands {
  terrain_type ${d.playerTerrain}
  land_percent ${pc}
  base_size ${baseSize}
}`;
  if (verbatim) inner += `\n${verbatim}\n`;

  return `<LAND_GENERATION>
${inner}
`.trimEnd() + "\n";
}
