# AoE II RMS Studio

Visual editor for **Age of Empires II–style Random Map Scripts** (`.rms`): typed `MapSpec`, export/import, approximate 2D preview, and an English **RAG copilot** (OpenAI + **local** vector index, or optional Supabase). The **`kb/`** tree is a **retrieval corpus for the copilot**, not your main end-user manual — you can still read or ship it for transparency if you want.

## Setup

```bash
pnpm install
cp .env.example .env.local
# At minimum: OPENAI_API_KEY
pnpm dev
```

## Environment

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | **Required** for ingest + `/api/chat` |
| `OPENAI_CHAT_MODEL` | Optional, default `gpt-4o-mini` |
| `OPENAI_EMBEDDING_MODEL` | Optional, default `text-embedding-3-small` (1536-dim) |
| `KB_RETRIEVAL` | `auto` (default), `local`, or `supabase` — see below |
| `KB_LOCAL_INDEX_PATH` | Optional path to JSON index (default `kb/.index/index.json`) |
| `SUPABASE_URL` | Optional — cloud `pgvector` instead of / in addition to local file |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional — with `SUPABASE_URL`, ingest also upserts DB |

## Copilot corpus (RAG) — **local by default**

`pnpm kb:ingest` only needs **`OPENAI_API_KEY`**. It writes **`kb/.index/index.json`** (chunk text + embeddings). `/api/chat` loads that file and runs **cosine top‑k** in Node — no database required.

- **`KB_RETRIEVAL=auto`** (default): use **`kb/.index/index.json`** if it exists; otherwise Supabase (if configured).
- **`KB_RETRIEVAL=local`**: local file only.
- **`KB_RETRIEVAL=supabase`**: Supabase only.

If you later add Supabase, run the SQL in [`supabase/migrations/001_kb_chunks.sql`](supabase/migrations/001_kb_chunks.sql) once; ingest will **still** write the local index **and** upsert when `SUPABASE_*` are set.

**Steps (local only):**

1. Put Markdown under `kb/` (e.g. `kb/reference/full_guide.md`).
2. Run:

```bash
pnpm kb:ingest
```

Optional: `KB_VERSION=2026-05-02 pnpm kb:ingest` to tag chunk metadata.

The folder **`kb/.index/`** is gitignored (generated; can be large).

## Codifying RMS from the guide (agents / you)

To align **static** `.rms` output with the guide without re-pasting instructions each time:

- Cursor loads [`.cursor/rules/rms-definitive-guide.mdc`](.cursor/rules/rms-definitive-guide.mdc) when editing `src/rms/`, `src/domain/`, and related UI.
- [`AGENTS.md`](AGENTS.md) states the same workflow for other tools.
- Run **`pnpm kb:toc`** to list headings with **line numbers** in `full_guide.md`, then read only those ranges.

## Scripts

- `pnpm dev` — Next.js dev server
- `pnpm build` / `pnpm start` — production
- `pnpm test` — Vitest (MapSpec + RMS serialization)
- `pnpm kb:ingest` — chunk + embed → **`kb/.index/index.json`** (+ optional Supabase)
- `pnpm kb:toc` — print guide outline (line numbers) for scoped reads

## Notes

- The canvas preview is **illustrative**; the exported `.rms` is the source of truth.
- The copilot uses retrieved chunks when the index exists; if you skip ingest, context is empty and the model will say so.
# aoe-rms-studio
