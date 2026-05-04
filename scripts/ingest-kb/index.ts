/**
 * KB ingest CLI: chunk markdown under kb/, embed with OpenAI.
 *
 * - Always writes a **local** index: `kb/.index/index.json` (for /api/chat without Supabase).
 * - Optionally upserts to Supabase when `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` are set.
 *
 * Usage:
 *   pnpm kb:ingest
 *
 * Requires: OPENAI_API_KEY
 * Optional: KB_VERSION, OPENAI_EMBEDDING_MODEL, SUPABASE_*
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { embedTexts } from "../../src/lib/embeddings";
import { getLocalKbIndexPath } from "../../src/lib/local-kb";

config({ path: path.resolve(process.cwd(), ".env.local") });
config();

const KB_ROOT = path.resolve(process.cwd(), "kb");
const KB_VERSION = process.env.KB_VERSION ?? new Date().toISOString().slice(0, 10);

async function* walkMarkdown(dir: string): AsyncGenerator<string> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === ".index") continue;
      yield* walkMarkdown(p);
    } else if (e.isFile() && e.name.endsWith(".md")) yield p;
  }
}

type Chunk = {
  id: string;
  content: string;
  metadata: Record<string, unknown>;
};

function sectionChunks(
  raw: string,
  sourcePath: string,
): { headingPath: string; body: string }[] {
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];
  const parts = normalized.split(/(?=^## )/m).filter((p) => p.trim());
  const out: { headingPath: string; body: string }[] = [];
  for (const part of parts) {
    const lines = part.split("\n");
    const headingLine = lines[0]?.replace(/^#+\s*/, "").trim() ?? "";
    const headingPath = headingLine || path.basename(sourcePath);
    const body = part.trim();
    if (body.length >= 30) out.push({ headingPath, body });
  }
  return out;
}

function splitBody(body: string, maxLen: number, overlap: number): string[] {
  if (body.length <= maxLen) return [body];
  const parts: string[] = [];
  let i = 0;
  while (i < body.length) {
    const end = Math.min(body.length, i + maxLen);
    let slice = body.slice(i, end);
    if (end < body.length) {
      const lastBreak = slice.lastIndexOf("\n\n");
      if (lastBreak > maxLen * 0.5) slice = slice.slice(0, lastBreak);
    }
    parts.push(slice.trim());
    i += Math.max(1, slice.length - overlap);
  }
  return parts.filter((p) => p.length >= 25);
}

function stableId(parts: string[]): string {
  return createHash("sha256").update(parts.join("|")).digest("hex").slice(0, 32);
}

async function loadAllChunks(): Promise<Chunk[]> {
  const chunks: Chunk[] = [];
  for await (const abs of walkMarkdown(KB_ROOT)) {
    const rel = path.relative(KB_ROOT, abs);
    const raw = await readFile(abs, "utf8");
    const sections = sectionChunks(raw, rel);
    let idx = 0;
    for (const sec of sections) {
      const pieces = splitBody(sec.body, 1800, 200);
      for (const piece of pieces) {
        const id = stableId([KB_VERSION, rel, sec.headingPath, String(idx)]);
        chunks.push({
          id,
          content: piece,
          metadata: {
            title: sec.headingPath,
            section: rel.replace(/\.md$/i, "").replaceAll(path.sep, "/"),
            source_path: rel.replaceAll(path.sep, "/"),
            heading_path: sec.headingPath,
            kb_version: KB_VERSION,
            language: "en",
            doc_type: "reference",
          },
        });
        idx++;
      }
    }
  }
  return chunks;
}

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.error("Missing OPENAI_API_KEY (set in .env.local)");
    process.exit(1);
  }

  const chunks = await loadAllChunks();
  if (!chunks.length) {
    console.error(`No markdown chunks found under ${KB_ROOT}`);
    process.exit(1);
  }

  const embeddingModel = process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small";
  console.log(`Embedding ${chunks.length} chunks (${embeddingModel})…`);
  const vectors = await embedTexts(chunks.map((c) => c.content));

  const rows = chunks.map((c, i) => ({
    id: c.id,
    content: c.content,
    embedding: vectors[i]!,
    metadata: c.metadata,
  }));

  const outPath = getLocalKbIndexPath();
  await mkdir(path.dirname(outPath), { recursive: true });
  const payload = {
    kb_version: KB_VERSION,
    embedding_model: embeddingModel,
    chunks: rows,
  };
  await writeFile(outPath, JSON.stringify(payload), "utf8");
  console.log(`Wrote local index: ${outPath} (${rows.length} chunks)`);

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const batchSize = 32;
    for (let i = 0; i < rows.length; i += batchSize) {
      const batch = rows.slice(i, i + batchSize);
      const { error } = await supabase.from("kb_chunks").upsert(batch, {
        onConflict: "id",
      });
      if (error) {
        console.error("Supabase upsert error", error.message);
        process.exit(1);
      }
      console.log(`Supabase upsert ${i + batch.length}/${rows.length}`);
    }
    console.log("Supabase upsert complete.");
  } else {
    console.log("Supabase not configured — local-only index. Copilot will use kb/.index/index.json.");
  }

  console.log("Done. KB version:", KB_VERSION);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
