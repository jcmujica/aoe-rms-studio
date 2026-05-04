/**
 * Non-exhaustive map of Zetnus guide skeleton vs Studio support.
 * "structured" = typed controls + emit; "partial" = core fields + verbatim/raw;
 * "raw" = verbatim / file tail only.
 */
export type CapabilityLevel = "structured" | "partial" | "raw";

export type GuideCapabilityRow = {
  section: string;
  level: CapabilityLevel;
  notes: string;
};

export const RMS_GUIDE_CAPABILITY_ROWS: GuideCapabilityRow[] = [
  {
    section: "Header / #define",
    level: "structured",
    notes: "MIN_SIZE, MAX_SIZE + optional header verbatim",
  },
  {
    section: "<PLAYER_SETUP>",
    level: "partial",
    notes: "random_placement preset or custom multi-line body; extra verbatim lines",
  },
  {
    section: "<LAND_GENERATION>",
    level: "structured",
    notes: "base_terrain + create_player_lands; optional verbatim",
  },
  {
    section: "<ELEVATION_GENERATION>",
    level: "structured",
    notes: "Single create_elevation pass from sliders; verbatim for extra passes",
  },
  {
    section: "<CLIFF_GENERATION>",
    level: "raw",
    notes: "Enable section + verbatim body (structured cliff UI deferred)",
  },
  {
    section: "<TERRAIN_GENERATION>",
    level: "partial",
    notes: "WATER + FOREST from core; extra create_terrain blocks as raw list",
  },
  {
    section: "<CONNECTION_GENERATION>",
    level: "raw",
    notes: "Verbatim body when non-empty",
  },
  {
    section: "<OBJECTS_GENERATION>",
    level: "partial",
    notes: "Gold / stone / straggler tree from core; extra create_object raw list",
  },
  {
    section: "Post-OBJECTS / linking",
    level: "raw",
    notes: "fileAppendAfterObjects (e.g. LINKING_GENERATION)",
  },
  {
    section: "Random code / conditionals / math",
    level: "raw",
    notes: "Use section verbatims; no structured AST yet",
  },
];
