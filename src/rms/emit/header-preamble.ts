import type { RmsStudioModel } from "@/domain/rms-studio-model";

export function emitHeaderPreamble(studio: RmsStudioModel): string {
  const spec = studio.core;
  const safeName = spec.name.replace(/\r?\n/g, " ").replace(/\*\//g, "").trim();
  const banner = `/* AoE II RMS Studio — ${safeName}
 * Generated script — validate in the in-game / community RMS tools you trust.
 */

#define MIN_SIZE ${spec.minSize}
#define MAX_SIZE ${spec.maxSize}`;
  const extra = studio.sectionVerbatim.header.trim();
  if (!extra) return `${banner}\n`;
  return `${banner}\n\n${extra}\n`;
}
