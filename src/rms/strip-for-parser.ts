/**
 * `aoe2-rms-parser` (v2.0.x) rejects `#define` and block comments; normalize for `parse()`.
 * Preserves line breaks so error line numbers stay closer to the editor buffer.
 */
export function stripRmsForAoeParser(rmsText: string): string {
  return rmsText
    .replace(/^\/\*[\s\S]*?\*\/\s*/m, (block) => {
      const n = (block.match(/\n/g) ?? []).length;
      return "\n".repeat(Math.max(1, n));
    })
    .replace(/^#define[^\r\n]*$/gm, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd();
}
