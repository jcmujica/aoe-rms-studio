import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { mapSpecFromStudio } from "@/domain/rms-studio-model";

/** Preview grid still keys off structured {@link RmsStudioModel.core} (MapSpec). */
export function derivePreviewSpecFromStudio(studio: RmsStudioModel) {
  return mapSpecFromStudio(studio);
}

export const PREVIEW_APPROXIMATES = [
  "LAND — player blobs, base terrains",
  "TERRAIN — WATER + FOREST fractions",
  "ELEVATION — hill shading from create_elevation max height",
  "OBJECTS — not drawn individually",
] as const;
