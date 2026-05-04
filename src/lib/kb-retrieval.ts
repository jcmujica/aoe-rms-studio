import {
  matchKbChunks as matchKbChunksSupabase,
  type MatchedChunk,
} from "./supabase-kb";
import { localKbIndexExists, matchKbChunksLocal } from "./local-kb";

export type { MatchedChunk };

/**
 * Retrieval for `/api/chat`.
 * - `KB_RETRIEVAL=supabase` — Supabase only.
 * - `KB_RETRIEVAL=local` — local `kb/.index/index.json` only.
 * - `auto` (default) — use local index file if present, otherwise Supabase.
 */
export async function matchKbChunks(
  embedding: number[],
  matchCount: number,
  filter: Record<string, unknown> = {},
): Promise<MatchedChunk[]> {
  const mode = process.env.KB_RETRIEVAL ?? "auto";

  if (mode === "supabase") {
    return matchKbChunksSupabase(embedding, matchCount, filter);
  }

  if (mode === "local") {
    const local = await matchKbChunksLocal(embedding, matchCount, filter);
    return local ?? [];
  }

  if (await localKbIndexExists()) {
    const local = await matchKbChunksLocal(embedding, matchCount, filter);
    if (local) return local;
  }

  return matchKbChunksSupabase(embedding, matchCount, filter);
}
