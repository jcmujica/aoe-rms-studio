import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export type MatchedChunk = {
  id: string;
  content: string;
  metadata: Record<string, unknown>;
  similarity: number;
};

export async function matchKbChunks(
  embedding: number[],
  matchCount: number,
  filter: Record<string, unknown> = {},
): Promise<MatchedChunk[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];

  const defaultFilter = { language: "en", ...filter };
  const { data, error } = await supabase.rpc("match_kb_chunks", {
    query_embedding: embedding,
    match_count: matchCount,
    filter: defaultFilter,
  });

  if (error) {
    console.error("match_kb_chunks error", error.message);
    return [];
  }

  if (!Array.isArray(data)) return [];

  return data.map((row: Record<string, unknown>) => ({
    id: String(row.id),
    content: String(row.content ?? ""),
    metadata: (row.metadata as Record<string, unknown>) ?? {},
    similarity: Number(row.similarity ?? 0),
  }));
}
