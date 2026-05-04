import { z } from "zod";
import { BASE_TERRAINS } from "./constants";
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
} from "./genie-objects.generated";

function zCsvEnum<const T extends readonly [string, string, ...string[]]>(
  values: T,
): z.ZodEnum<{ [K in T[number]]: K }> {
  return z.enum(values);
}

const mapSpecBaseSchema = z.object({
  /** File / map display name (sanitized in RMS comment). */
  name: z.string().min(1).max(80).default("Untitled map"),
  minSize: z.number().int().min(40).max(480).default(120),
  maxSize: z.number().int().min(40).max(480).default(120),
  /**
   * `<TERRAIN_GENERATION>` → `create_terrain WATER { … land_percent … }` using
   * `terrainBaseTerrain` as `base_terrain` inside that block.
   */
  waterMixPercent: z.number().int().min(0).max(100).default(15),
  /**
   * `<LAND_GENERATION>` → `create_player_lands { land_percent … }` — total map share
   * for all player lands (split evenly per player).
   */
  landPercent: z.number().int().min(10).max(100).default(75),
  /** `<LAND_GENERATION>` → `create_player_lands { base_size … }` (square origin radius). */
  playerLandBaseSize: z.number().int().min(4).max(24).default(9),
  /** `<LAND_GENERATION>` → `create_player_lands { terrain_type … }`. */
  playerLandTerrain: z.enum(BASE_TERRAINS).default("GRASS"),
  /** `<LAND_GENERATION>` top-level `base_terrain` — initial map fill before growth. */
  terrainBaseTerrain: z.enum(BASE_TERRAINS).default("GRASS"),
  /** RMS: `create_terrain FOREST` land_percent + straggler/tree clusters. */
  forestDensityPercent: z.number().int().min(0).max(100).default(35),
  /** `create_object` token from `constants.csv` (DE). */
  goldMineObject: zCsvEnum(RMS_GOLD_OBJECTS).default(DEFAULT_RMS_GOLD_OBJECT),
  stoneMineObject: zCsvEnum(RMS_STONE_OBJECTS).default(DEFAULT_RMS_STONE_OBJECT),
  /** Straggler tree type (`create_object`); options from CSV (DE-playable trees). */
  forestTreeObject: zCsvEnum(RMS_STRAGGLER_TREE_OBJECTS).default(DEFAULT_RMS_FOREST_TREE_OBJECT),
  goldAbundancePercent: z.number().int().min(0).max(100).default(40),
  stoneAbundancePercent: z.number().int().min(0).max(100).default(35),
  /**
   * Drives `<ELEVATION_GENERATION>` `create_elevation` max height (1–16) and hill size
   * (`number_of_tiles` / `number_of_clumps`); not a single RMS attribute name.
   */
  elevationStrengthPercent: z.number().int().min(0).max(100).default(50),
});

export const mapSpecPatchSchema = mapSpecBaseSchema.partial();

export const mapSpecSchema = mapSpecBaseSchema.refine((d) => d.minSize <= d.maxSize, {
  message: "minSize must be <= maxSize",
  path: ["maxSize"],
});

export type MapSpec = z.infer<typeof mapSpecSchema>;

/** Re-export for UI / RMS helpers that need narrowed types. */
export type { RmsGoldObject, RmsStoneObject, RmsStragglerTreeObject };

export const defaultMapSpec: MapSpec = mapSpecSchema.parse({});

export function parseMapSpec(input: unknown): MapSpec {
  return mapSpecSchema.parse(input);
}

export function safeParseMapSpec(input: unknown) {
  return mapSpecSchema.safeParse(input);
}
