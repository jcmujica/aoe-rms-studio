import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { emitCliffGenerationSection } from "./cliff-generation";
import { emitConnectionGenerationSection } from "./connection-generation";
import { emitElevationGenerationSection } from "./elevation-generation";
import { emitHeaderPreamble } from "./header-preamble";
import { emitLandGenerationSection } from "./land-generation";
import { emitObjectsGenerationSection } from "./objects-generation";
import { emitPlayerSetupSection } from "./player-setup";
import { emitTerrainGenerationSection } from "./terrain-generation";

/**
 * Compose full RMS in Zetnus guide skeleton order
 * (PLAYER → LAND → ELEVATION → CLIFF → TERRAIN → CONNECTION → OBJECTS).
 */
export function emitRms(studio: RmsStudioModel): string {
  const parts = [
    emitHeaderPreamble(studio),
    emitPlayerSetupSection(studio),
    emitLandGenerationSection(studio),
    emitElevationGenerationSection(studio),
    emitCliffGenerationSection(studio),
    emitTerrainGenerationSection(studio),
    emitConnectionGenerationSection(studio),
    emitObjectsGenerationSection(studio),
  ].filter((p) => p.length > 0);

  let body = parts.join("");
  if (!body.endsWith("\n")) body += "\n";

  const tail = studio.fileAppendAfterObjects.trim();
  if (!tail) return body;

  return `${body}\n${tail}\n`;
}

export { emitCliffGenerationSection } from "./cliff-generation";
export { emitConnectionGenerationSection } from "./connection-generation";
export { emitElevationGenerationSection } from "./elevation-generation";
export { emitHeaderPreamble } from "./header-preamble";
export { emitLandGenerationSection } from "./land-generation";
export { emitObjectsGenerationSection } from "./objects-generation";
export { emitPlayerSetupSection } from "./player-setup";
export { emitTerrainGenerationSection } from "./terrain-generation";
