import type { MapSpec } from "@/domain/map-spec";
import { studioFromMapSpec } from "@/domain/rms-studio-model";
import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { emitRms } from "@/rms/emit";

/**
 * Serialize to RMS using the guide skeleton section order
 * (PLAYER → LAND → ELEVATION → CLIFF → TERRAIN → CONNECTION → OBJECTS).
 */
export function emitStudioRms(studio: RmsStudioModel): string {
  return emitRms(studio);
}

/** Backward-compat: MapSpec-only studio (no cliffs, extra blocks, or verbatims). */
export function toRmsString(spec: MapSpec): string {
  return emitRms(studioFromMapSpec(spec));
}

/** MapSpec + trailing file text (post-OBJECTS sections). Kept for callers that still pass split args. */
export function composeRmsOutput(spec: MapSpec, append: string): string {
  return emitRms({
    ...studioFromMapSpec(spec),
    fileAppendAfterObjects: append.trim(),
  });
}
