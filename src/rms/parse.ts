import { mapSpecSchema, type MapSpec } from "@/domain/map-spec";
import { BASE_TERRAINS, type BaseTerrain } from "@/domain/constants";
import { clampRmsInt } from "@/domain/spec-rms-derived";
import {
  DEFAULT_RMS_FOREST_TREE_OBJECT,
  DEFAULT_RMS_GOLD_OBJECT,
  DEFAULT_RMS_STONE_OBJECT,
  RMS_GOLD_OBJECTS,
  RMS_STONE_OBJECTS,
  RMS_STRAGGLER_TREE_OBJECTS,
  type RmsGoldObject,
  type RmsStoneObject,
  type RmsStragglerTreeObject,
} from "@/domain/genie-objects.generated";

function pickTerrain(token: string | undefined): BaseTerrain | undefined {
  if (!token) return undefined;
  const u = token.toUpperCase();
  return (BASE_TERRAINS as readonly string[]).includes(u) ? (u as BaseTerrain) : undefined;
}

/** `{ ... }` body after `directive`, respecting nested braces. */
function extractBraceBlockAfterDirective(raw: string, directive: RegExp): string | null {
  const m = raw.match(directive);
  if (!m || m.index === undefined) return null;
  const open = raw.indexOf("{", m.index);
  if (open < 0) return null;
  let depth = 0;
  for (let i = open; i < raw.length; i++) {
    const c = raw[i];
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return raw.slice(open + 1, i);
    }
  }
  return null;
}

function inferElevationStrengthFromCreateElevation(raw: string): number | undefined {
  const m = raw.match(/create_elevation\s+(\d+)\s*\{/i);
  if (!m) return undefined;
  const maxH = Number(m[1]);
  if (!Number.isFinite(maxH)) return undefined;
  const h = Math.max(1, Math.min(16, maxH));
  return Math.round(((h - 1) / 15) * 100);
}

function percentChanceBeforeCreateObject(section: string, objectConstant: string) {
  const re = new RegExp(
    `percent_chance\\s+(\\d+)\\s*\\r?\\n\\s*create_object\\s+${objectConstant}\\b`,
    "i",
  );
  const m = section.match(re);
  return m ? Number(m[1]) : undefined;
}

function normalizeImportedGold(rawType: string): RmsGoldObject {
  const u = rawType.toUpperCase().trim();
  if (u === "GOLDMINE") return "GOLD";
  const set = RMS_GOLD_OBJECTS as readonly string[];
  if ((set as readonly string[]).includes(u)) return u as RmsGoldObject;
  return DEFAULT_RMS_GOLD_OBJECT;
}

function normalizeImportedStone(rawType: string): RmsStoneObject {
  const u = rawType.toUpperCase().trim();
  if (u === "STONEMINE") return "STONE";
  const set = RMS_STONE_OBJECTS as readonly string[];
  if ((set as readonly string[]).includes(u)) return u as RmsStoneObject;
  return DEFAULT_RMS_STONE_OBJECT;
}

function parseImportedGoldMineObject(raw: string): RmsGoldObject | undefined {
  for (const name of ["GOLD_MINE", "GOLD", "GOLDMINE"] as const) {
    const inner = extractBraceBlockAfterDirective(
      raw,
      new RegExp(`create_object\\s+${name}\\b`, "i"),
    );
    if (inner !== null) return normalizeImportedGold(name);
  }
  return undefined;
}

function parseImportedStoneMineObject(raw: string): RmsStoneObject | undefined {
  for (const name of ["STONE_MINE", "STONE", "STONEMINE"] as const) {
    const inner = extractBraceBlockAfterDirective(
      raw,
      new RegExp(`create_object\\s+${name}\\b`, "i"),
    );
    if (inner !== null) return normalizeImportedStone(name);
  }
  return undefined;
}

function parseImportedForestTreeObject(objSectionMatch: string): RmsStragglerTreeObject {
  const variants = [...RMS_STRAGGLER_TREE_OBJECTS].sort((a, b) => b.length - a.length);
  for (const t of variants) {
    const re = new RegExp(`create_object\\s+${t}\\b`, "i");
    if (re.test(objSectionMatch)) return t;
  }
  return DEFAULT_RMS_FOREST_TREE_OBJECT;
}

/**
 * Best-effort import: extracts fields that match what {@link toRmsString} emits.
 */
export function parseRmsToMapSpec(raw: string, base: MapSpec = mapSpecSchema.parse({})): MapSpec {
  const minM = raw.match(/#define\s+MIN_SIZE\s+(\d+)/i);
  const maxM = raw.match(/#define\s+MAX_SIZE\s+(\d+)/i);

  const playerLandsInner =
    extractBraceBlockAfterDirective(raw, /\bcreate_player_lands\b/i) ??
    raw.match(/player_land\s*\{([\s\S]*?)\}/i)?.[1];

  let landPercent = base.landPercent;
  let playerLandBaseSize = base.playerLandBaseSize;
  let playerLandTerrain = base.playerLandTerrain;
  if (playerLandsInner) {
    const lp = playerLandsInner.match(/land_percent\s+(\d+)/i);
    const bs = playerLandsInner.match(/base_size\s+(\d+)/i);
    const tt = playerLandsInner.match(/terrain_type\s+(\w+)/i);
    const legacyBt = playerLandsInner.match(/base_terrain\s+(\w+)/i);
    if (lp) landPercent = Number(lp[1]);
    if (bs) playerLandBaseSize = Number(bs[1]);
    const terr = tt?.[1] ?? legacyBt?.[1];
    if (terr) playerLandTerrain = pickTerrain(terr) ?? playerLandTerrain;
  }

  const landSection = raw.match(/<LAND_GENERATION>[\s\S]*?(?=<[A-Z_]+>|$)/i);
  let terrainBaseTerrain = base.terrainBaseTerrain;
  if (landSection) {
    const bm = landSection[0].match(/base_terrain\s+(\w+)/i);
    if (bm) terrainBaseTerrain = pickTerrain(bm[1]) ?? terrainBaseTerrain;
  }

  const objSectionMatch = raw.match(/<OBJECTS_GENERATION>([\s\S]*?)(?=<[A-Z_]+>|$)/i)?.[1] ?? "";

  const terrainGen = raw.match(/<TERRAIN_GENERATION>[\s\S]*?(?=<[A-Z_]+>|$)/i);
  let waterMixPercent = base.waterMixPercent;
  let forestDensityPercent = base.forestDensityPercent;

  if (terrainGen?.[0]) {
    const waterInner = extractBraceBlockAfterDirective(
      terrainGen[0],
      /create_terrain\s+WATER\b/i,
    );
    const wp = waterInner?.match(/land_percent\s+(\d+)/i);
    if (wp) waterMixPercent = Number(wp[1]);

    const forestInner = extractBraceBlockAfterDirective(
      terrainGen[0],
      /create_terrain\s+FOREST\b/i,
    );
    const fp = forestInner?.match(/land_percent\s+(\d+)/i);
    if (fp) forestDensityPercent = clampRmsInt(Number(fp[1]), 0, 100);
    else {
      const treeObj = RMS_STRAGGLER_TREE_OBJECTS.some((t) =>
        new RegExp(`create_object\\s+${t}\\b`, "i").test(objSectionMatch),
      );
      if (!treeObj) forestDensityPercent = 0;
      else {
        const fc = percentChanceBeforeCreateObject(objSectionMatch, "FOREST_TREE");
        if (fc !== undefined) forestDensityPercent = fc;
      }
    }
  }

  const goldMineObject = parseImportedGoldMineObject(raw) ?? base.goldMineObject;
  const stoneMineObject = parseImportedStoneMineObject(raw) ?? base.stoneMineObject;
  const forestTreeObject = parseImportedForestTreeObject(objSectionMatch);

  const goldBlock =
    extractBraceBlockAfterDirective(raw, /create_object\s+GOLD\b/i) ??
    extractBraceBlockAfterDirective(raw, /create_object\s+GOLD_MINE\b/i) ??
    extractBraceBlockAfterDirective(raw, /create_object\s+GOLDMINE\b/i);

  const goldNg = goldBlock?.match(/number_of_groups\s+(\d+)/i);

  let goldAbundancePercent = base.goldAbundancePercent;
  if (goldNg) {
    goldAbundancePercent = clampRmsInt(
      Math.round(((Number(goldNg[1]) - 2) / 18) * 100),
      0,
      100,
    );
  } else {
    const gp = percentChanceBeforeCreateObject(objSectionMatch, "GOLDMINE");
    const gp2 = percentChanceBeforeCreateObject(objSectionMatch, "GOLD");
    if (gp !== undefined) goldAbundancePercent = gp;
    else if (gp2 !== undefined) goldAbundancePercent = gp2;
  }

  const stoneBlock =
    extractBraceBlockAfterDirective(raw, /create_object\s+STONE\b/i) ??
    extractBraceBlockAfterDirective(raw, /create_object\s+STONE_MINE\b/i) ??
    extractBraceBlockAfterDirective(raw, /create_object\s+STONEMINE\b/i);

  const stoneNg = stoneBlock?.match(/number_of_groups\s+(\d+)/i);

  let stoneAbundancePercent = base.stoneAbundancePercent;
  if (stoneNg) {
    stoneAbundancePercent = clampRmsInt(
      Math.round(((Number(stoneNg[1]) - 2) / 16) * 100),
      0,
      100,
    );
  } else {
    const sp = percentChanceBeforeCreateObject(objSectionMatch, "STONEMINE");
    const sp2 = percentChanceBeforeCreateObject(objSectionMatch, "STONE");
    if (sp !== undefined) stoneAbundancePercent = sp;
    else if (sp2 !== undefined) stoneAbundancePercent = sp2;
  }

  const elevStrength = inferElevationStrengthFromCreateElevation(raw);

  const minSize = minM ? Number(minM[1]) : base.minSize;
  const maxSize = maxM ? Number(maxM[1]) : base.maxSize;

  const parsed = mapSpecSchema.safeParse({
    ...base,
    minSize,
    maxSize,
    landPercent,
    playerLandBaseSize,
    playerLandTerrain,
    terrainBaseTerrain,
    forestDensityPercent,
    goldMineObject,
    stoneMineObject,
    forestTreeObject,
    goldAbundancePercent,
    stoneAbundancePercent,
    elevationStrengthPercent: elevStrength ?? base.elevationStrengthPercent,
    waterMixPercent,
  });

  if (!parsed.success) return base;
  return parsed.data;
}
