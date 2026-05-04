/**
 * Text after `<OBJECTS_GENERATION>…</>` — i.e. anything following the next `<SECTION>`
 * header or EOF. Preserves linking / connection / unsupported blocks on import → export.
 */
export function extractRmsAppendAfterObjectsGeneration(raw: string): string {
  const full = raw.match(/<OBJECTS_GENERATION>([\s\S]*?)(?=<[A-Z_]+>|$)/i);
  if (!full || full.index === undefined) return "";

  const consumedEnd = full.index + full[0].length;
  const tail = raw.slice(consumedEnd).replace(/^\s+/, "").replace(/\s+$/, "");
  return tail;
}
