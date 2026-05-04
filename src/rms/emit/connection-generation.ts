import type { RmsStudioModel } from "@/domain/rms-studio-model";

export function emitConnectionGenerationSection(studio: RmsStudioModel): string {
  const raw = studio.sectionVerbatim.connectionGeneration.trim();
  if (!raw) return "";

  return `<CONNECTION_GENERATION>
${raw}
`.trimEnd() + "\n";
}
