import { existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

import type { MatchedChunk } from "./supabase-kb";

export type LocalKbIndexFile = {
  kb_version: string;
  embedding_model?: string;
  chunks: Array<{
    id: string;
    content: string;
    metadata: Record<string, unknown>;
    embedding: number[];
  }>;
};

/** Default path: `kb/.index/index.json` (gitignored, built by `pnpm kb:ingest`). */
export function getLocalKbIndexPath(): string {
  const custom = process.env.KB_LOCAL_INDEX_PATH;
  if (custom) return path.isAbsolute(custom) ? custom : path.resolve(process.cwd(), custom);
  return path.join(
    /* turbopackIgnore: true */ process.cwd(),
    "kb",
    ".index",
    "index.json",
  );
}

function metadataMatches(meta: Record<string, unknown>, filter: Record<string, unknown>): boolean {
  if (Object.keys(filter).length === 0) return true;
  for (const [k, v] of Object.entries(filter)) {
    if (meta[k] !== v) return false;
  }
  return true;
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i]! * b[i]!;
    na += a[i]! * a[i]!;
    nb += b[i]! * b[i]!;
  }
  const denom = Math.sqrt(na) * Math.sqrt(nb);
  return denom > 0 ? dot / denom : 0;
}

let cache: { path: string; mtimeMs: number; data: LocalKbIndexFile } | null = null;

async function loadIndex(): Promise<LocalKbIndexFile | null> {
  const p = getLocalKbIndexPath();
  if (!existsSync(p)) return null;
  const st = await stat(p);
  if (cache && cache.path === p && cache.mtimeMs === st.mtimeMs) return cache.data;
  const raw = await readFile(p, "utf8");
  const data = JSON.parse(raw) as LocalKbIndexFile;
  if (!data.chunks || !Array.isArray(data.chunks)) return null;
  cache = { path: p, mtimeMs: st.mtimeMs, data };
  return data;
}

/** Top-k by cosine similarity, optional metadata filter (e.g. `{ language: "en" }`). */
export async function matchKbChunksLocal(
  embedding: number[],
  matchCount: number,
  filter: Record<string, unknown> = {},
): Promise<MatchedChunk[] | null> {
  const idx = await loadIndex();
  if (!idx) return null;

  const defaultFilter = { language: "en", ...filter };
  const scored: MatchedChunk[] = [];

  for (const c of idx.chunks) {
    if (!metadataMatches(c.metadata ?? {}, defaultFilter)) continue;
    const similarity = cosineSimilarity(embedding, c.embedding);
    scored.push({
      id: c.id,
      content: c.content,
      metadata: c.metadata ?? {},
      similarity,
    });
  }

  scored.sort((a, b) => b.similarity - a.similarity);
  return scored.slice(0, Math.max(1, matchCount));
}

export async function localKbIndexExists(): Promise<boolean> {
  return existsSync(getLocalKbIndexPath());
}
