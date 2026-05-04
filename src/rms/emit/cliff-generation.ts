import type { RmsStudioModel } from "@/domain/rms-studio-model";

export function emitCliffGenerationSection(studio: RmsStudioModel): string {
  if (!studio.cliffGenerationEnabled) return "";

  const body = studio.sectionVerbatim.cliffGeneration.trim();
  if (!body) {
    return `<CLIFF_GENERATION>

`.trimEnd() + "\n";
  }

  return `<CLIFF_GENERATION>
${body}
`.trimEnd() + "\n";
}
