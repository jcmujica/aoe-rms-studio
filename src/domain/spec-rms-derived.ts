import type { MapSpec } from "@/domain/map-spec";
import type { BaseTerrain } from "@/domain/constants";

/** Shared integer clamp — must match RMS emission (`serialize`) for the same numeric fields. */
export function clampRmsInt(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

export type DerivedRmsParams = {
  landPercentPlayerLands: number;
  playerBaseSize: number;
  waterTerrainLandPercent: number;
  baseTerrain: BaseTerrain;
  playerTerrain: BaseTerrain;
  elevation: {
    maxHeight: number;
    numberOfTiles: number;
    numberOfClumps: number;
  };
  /** Same as UI `forestDensityPercent`; drives `create_terrain FOREST` + straggler trees. */
  objectForestPct: number;
  objectGoldPct: number;
  objectStonePct: number;
  /**
   * `base_terrain` for `create_terrain FOREST` — land where forest may replace tiles
   * (ocean maps use player island terrain instead of WATER).
   */
  forestTerrainBase: BaseTerrain;
  /** Matches `forestDensityPercent`; 0 ⇒ no forest terrain / tree object blocks. */
  forestTerrainLandPercent: number;
  forestNumberOfClumps: number;
  forestClumpingFactor: number;
  forestTreesPerGroup: number;
  forestTreeNumberOfGroups: number;
  goldMineNumberOfGroups: number;
  stoneMineNumberOfGroups: number;
};

/** Numeric / enum parameters actually written into emitted RMS (same as `toRmsString`). */
export function deriveRmsParamsFromSpec(spec: MapSpec): DerivedRmsParams {
  const s = clampRmsInt(spec.elevationStrengthPercent, 0, 100);

  const maxHeight = Math.max(1, Math.min(16, Math.round(1 + (s / 100) * 15)));
  const numberOfTiles = Math.max(80, Math.round(200 + (s / 100) * 2800));
  const numberOfClumps = Math.max(1, Math.round(2 + (s / 100) * 14));

  const fd = clampRmsInt(spec.forestDensityPercent, 0, 100);
  const forestTerrainBase =
    spec.terrainBaseTerrain === "WATER" ? spec.playerLandTerrain : spec.terrainBaseTerrain;
  const forestTerrainLandPercent = fd === 0 ? 0 : Math.max(1, fd);

  const goldPct = clampRmsInt(spec.goldAbundancePercent, 0, 100);
  const stonePct = clampRmsInt(spec.stoneAbundancePercent, 0, 100);

  return {
    landPercentPlayerLands: clampRmsInt(spec.landPercent, 10, 100),
    playerBaseSize: clampRmsInt(spec.playerLandBaseSize, 4, 24),
    waterTerrainLandPercent: clampRmsInt(spec.waterMixPercent, 0, 100),
    baseTerrain: spec.terrainBaseTerrain,
    playerTerrain: spec.playerLandTerrain,
    elevation: { maxHeight, numberOfTiles, numberOfClumps },
    objectForestPct: fd,
    objectGoldPct: goldPct,
    objectStonePct: stonePct,
    forestTerrainBase,
    forestTerrainLandPercent,
    forestNumberOfClumps:
      fd === 0 ? 0 : clampRmsInt(Math.round(8 + fd * 2.8), 6, 280),
    forestClumpingFactor: clampRmsInt(Math.round(3 + fd * 0.05), 3, 9),
    forestTreesPerGroup: fd === 0 ? 0 : clampRmsInt(Math.round(3 + fd * 0.05), 3, 8),
    forestTreeNumberOfGroups: fd === 0 ? 0 : clampRmsInt(Math.round(12 + fd * 3.2), 8, 320),
    goldMineNumberOfGroups: clampRmsInt(Math.round(2 + (goldPct / 100) * 18), 1, 24),
    stoneMineNumberOfGroups: clampRmsInt(Math.round(2 + (stonePct / 100) * 16), 1, 22),
  };
}

/** 0–1 hill visual weight keyed off the same elevation max height emitted in RMS. */
export function previewElevationBlendT(derived: DerivedRmsParams): number {
  return (derived.elevation.maxHeight - 1) / 15;
}

/**
 * RMS `create_terrain WATER { land_percent }` replaces part of dry base terrain.
 * Returned radius scales player blob heuristic with `create_player_lands.base_size`.
 */
export function previewPlayerLandBlobRadii(
  derived: DerivedRmsParams,
  avgTileDimension: number,
): { blobCore: number; blobFalloff: number } {
  const mapScale = Math.max(0.45, Math.min(1.35, 120 / avgTileDimension));
  const lp = derived.landPercentPlayerLands / 100;
  const bs = derived.playerBaseSize;
  const blobCore =
    (0.072 * mapScale * lp * (bs / 10)) * (0.85 + 0.15 * lp);
  const blobFalloff = blobCore * 1.55;
  return { blobCore, blobFalloff };
}
