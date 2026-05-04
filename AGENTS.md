<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## RMS authoring (this repo)

- **Source of truth for syntax and constants:** [`kb/reference/full_guide.md`](kb/reference/full_guide.md) (Zetnus Definitive Random Map Scripting Guide).
- **Object/resource tokens (`create_object`):** curated from [`kb/reference/constants.csv`](kb/reference/constants.csv). After editing that CSV, run **`pnpm gen:constants`** and commit `src/domain/genie-objects.generated.ts`.
- **Before changing** `src/rms/`, `src/domain/`, or controls that map to RMS: read the **table of contents** (lines ~8–47 of that file), then the **specific section** you are implementing. Run **`pnpm kb:toc`** for a heading → line outline.
- **Encode behavior in TypeScript** (Zod + builders). The RAG copilot explains; it must not be the only reference for emitted `.rms`.
- **Hybrid RMS studio model:** [`src/domain/rms-studio-model.ts`](src/domain/rms-studio-model.ts) (`RmsStudioModel`) wraps structured `core` (**MapSpec**) plus section verbatims, cliffs, connections, extra `create_terrain` / `create_object` blocks, and file tail. Modular emit lives under [`src/rms/emit/`](src/rms/emit/). UI parse checks use **`aoe2-rms-parser`** (see [`src/rms/diagnostics.ts`](src/rms/diagnostics.ts)) after [`stripRmsForAoeParser`](src/rms/strip-for-parser.ts). Copilot patches may send `rmsStudio`, `patch`, and `studioPatch` (see `/api/chat`).

See also [`.cursor/rules/rms-definitive-guide.mdc`](.cursor/rules/rms-definitive-guide.mdc) when using Cursor.
