/**
 * Print markdown headings in kb/reference/full_guide.md with line numbers.
 * Use this to find slice ranges before reading the guide in chunks.
 *
 *   pnpm kb:toc
 *   pnpm kb:toc --limit 120
 *   pnpm kb:toc --from 220 --to 900
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const GUIDE = path.resolve(process.cwd(), "kb/reference/full_guide.md");

function main() {
  const args = process.argv.slice(2);
  let limit = 200;
  let fromLine = 1;
  let toLine = Infinity;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--limit" && args[i + 1]) limit = Number(args[++i]);
    if (args[i] === "--from" && args[i + 1]) fromLine = Number(args[++i]);
    if (args[i] === "--to" && args[i + 1]) toLine = Number(args[++i]);
  }

  let raw: string;
  try {
    raw = readFileSync(GUIDE, "utf8");
  } catch {
    console.error(`Missing guide: ${GUIDE}`);
    process.exit(1);
  }

  const lines = raw.split(/\r?\n/);
  const rows: { line: number; level: number; text: string }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    if (lineNum < fromLine || lineNum > toLine) continue;
    const m = lines[i]?.match(/^(#{1,3})\s+(.+)$/);
    if (!m) continue;
    const text = m[2]!.replace(/\*\*/g, "").replace(/\{#[^}]+\}\s*$/, "").trim();
    rows.push({ line: lineNum, level: m[1]!.length, text: text.slice(0, 100) });
  }

  const out = rows.slice(0, limit);
  for (const r of out) {
    console.log(`${String(r.line).padStart(5)}  ${"#".repeat(r.level)} ${r.text}`);
  }
  console.error(`\n(${out.length} headings shown; file has ${lines.length} lines; guide: ${GUIDE})`);
}

main();
