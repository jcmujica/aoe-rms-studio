/** AoE II DE–style terrain tokens commonly used in RMS `base_terrain` / land definitions. */
export const BASE_TERRAINS = [
  "GRASS",
  "DIRT",
  "DESERT",
  "SNOW",
  "PALM_DESERT",
  "WATER",
] as const;

export type BaseTerrain = (typeof BASE_TERRAINS)[number];
