import type { RmsStudioModel } from "@/domain/rms-studio-model";

export function emitPlayerSetupSection(studio: RmsStudioModel): string {
  const preset =
    studio.playerSetupPreset === "custom"
      ? studio.playerSetupCustomBody.trim() || "# custom player setup — add directives"
      : "random_placement";
  const verbatim = studio.sectionVerbatim.playerSetup.trim();
  const inner = verbatim ? `${preset}\n${verbatim}\n` : `${preset}\n`;
  return `<PLAYER_SETUP>
${inner}`.trimEnd() + "\n";
}
