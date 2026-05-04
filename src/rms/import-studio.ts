import {
  RMS_GOLD_OBJECTS,
  RMS_STONE_OBJECTS,
  RMS_STRAGGLER_TREE_OBJECTS,
} from "@/domain/genie-objects.generated";
import {
  mergeRmsStudioPatch,
  type RmsStudioModel,
} from "@/domain/rms-studio-model";
import { extractRmsAppendAfterObjectsGeneration } from "@/rms/import-tail";
import { parseRmsToMapSpec } from "@/rms/parse";

function extractTaggedSection(innerTag: string, raw: string): string | undefined {
  const re = new RegExp(`<${innerTag}>([\\s\\S]*?)(?=<[A-Z_]+>|$)`, "i");
  const m = raw.match(re);
  if (!m?.[1]) return undefined;
  return m[1].trim();
}

function extractBraceBlocks(inner: string, kw: string): string[] {
  const re = new RegExp(`${kw}\\s+[^{]+\\{`, "gi");
  const out: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(inner)) !== null) {
    const open = inner.indexOf("{", m.index);
    if (open < 0) continue;
    let depth = 0;
    let i = open;
    for (; i < inner.length; i++) {
      const c = inner[i];
      if (c === "{") depth++;
      else if (c === "}") {
        depth--;
        if (depth === 0) {
          out.push(inner.slice(m.index, i + 1).trim());
          break;
        }
      }
    }
  }
  return out;
}

/** Text before `<PLAYER_SETUP>` after stripping canonical banner `#define`s and comment. */
export function extractHeaderVerbatimRemainder(raw: string): string {
  const idx = raw.search(/<PLAYER_SETUP>/i);
  if (idx < 0) return "";
  const pre = raw.slice(0, idx);
  let s = pre.replace(/^\/\*[\s\S]*?\*\/\s*/m, "").trimEnd();
  s = s.replace(/^#define\s+(MIN_SIZE|MAX_SIZE)\s+\d+\s*$/gm, "").trimEnd();
  return s.trim();
}

function classifyPlayerSetup(body: string): {
  playerSetupPreset: RmsStudioModel["playerSetupPreset"];
  playerSetupCustomBody: string;
  /** Lines after initial `random_placement`, if any — merged into {@link SectionVerbatim.playerSetup}. */
  playerSetupVerbatimRest: string;
} {
  const lines = body.split(/\r?\n/);
  const first = lines[0]?.trim() ?? "";
  if (/^random_placement$/i.test(first)) {
    return {
      playerSetupPreset: "random_placement",
      playerSetupCustomBody: "",
      playerSetupVerbatimRest: lines.slice(1).join("\n").trim(),
    };
  }
  return {
    playerSetupPreset: "custom",
    playerSetupCustomBody: body.trim(),
    playerSetupVerbatimRest: "",
  };
}

function isGoldBlock(tok: string): boolean {
  const u = tok.toUpperCase();
  return RMS_GOLD_OBJECTS.some((x) => x === u) || u === "GOLDMINE";
}

function isStoneBlock(tok: string): boolean {
  const u = tok.toUpperCase();
  return RMS_STONE_OBJECTS.some((x) => x === u) || u === "STONEMINE";
}

function isTreeBlock(tok: string): boolean {
  const u = tok.toUpperCase();
  return RMS_STRAGGLER_TREE_OBJECTS.some((x) => x === u);
}

function extractExtraTerrainAndObjects(raw: string): Pick<
  RmsStudioModel,
  "extraTerrainBlocks" | "extraObjectBlocks"
> {
  const terrainInner =
    extractTaggedSection("TERRAIN_GENERATION", raw)?.trim() ?? "";
  const objectInner = extractTaggedSection("OBJECTS_GENERATION", raw)?.trim() ?? "";

  const terrainBlocks = extractBraceBlocks(terrainInner, "create_terrain");
  const extraTerr: string[] = [];
  for (const b of terrainBlocks) {
    const m = /^create_terrain\s+(\S+)/i.exec(b);
    const t = (m?.[1] ?? "").toUpperCase();
    if (t === "WATER" || t === "FOREST") continue;
    extraTerr.push(b);
  }

  const objBlocks = extractBraceBlocks(objectInner, "create_object");
  const extraObjs: string[] = [];
  for (const b of objBlocks) {
    const m = /^create_object\s+(\S+)/i.exec(b);
    const t = (m?.[1] ?? "").toUpperCase();
    if (isGoldBlock(t) || isStoneBlock(t) || isTreeBlock(t)) continue;
    extraObjs.push(b);
  }

  return {
    extraTerrainBlocks: extraTerr,
    extraObjectBlocks: extraObjs,
  };
}

/**
 * Structured {@link RmsStudioModel.core} from heuristics;
 * tails / cliffs / connections / extras preserved verbatim.
 */
export function importRmsToStudio(raw: string, base: RmsStudioModel): RmsStudioModel {
  const core = parseRmsToMapSpec(raw, base.core);
  const fileAppendAfterObjects = extractRmsAppendAfterObjectsGeneration(raw);
  const headerExtra = extractHeaderVerbatimRemainder(raw);

  const cliffInner = extractTaggedSection("CLIFF_GENERATION", raw);
  const cliffTagged = /<CLIFF_GENERATION>/i.test(raw);
  const connInner = extractTaggedSection("CONNECTION_GENERATION", raw);
  const connectionTagged = /<CONNECTION_GENERATION>/i.test(raw);
  const playerInner = extractTaggedSection("PLAYER_SETUP", raw)?.trim() ?? "";

  const playerBits = classifyPlayerSetup(playerInner);

  let next: RmsStudioModel = mergeRmsStudioPatch(base, {
    core,
    fileAppendAfterObjects,
    cliffGenerationEnabled: cliffTagged,
    sectionVerbatim: {
      ...base.sectionVerbatim,
      header: headerExtra,
      playerSetup: playerBits.playerSetupVerbatimRest,
      cliffGeneration: cliffTagged ? (cliffInner ?? "") : "",
      connectionGeneration: connectionTagged ? (connInner ?? "") : "",
    },
    playerSetupPreset: playerBits.playerSetupPreset,
    playerSetupCustomBody: playerBits.playerSetupCustomBody,
  });

  const extras = extractExtraTerrainAndObjects(raw);
  next = mergeRmsStudioPatch(next, extras);

  return next;
}
