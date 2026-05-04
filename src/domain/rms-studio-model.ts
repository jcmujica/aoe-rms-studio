import { z } from "zod";
import {
  defaultMapSpec,
  mapSpecPatchSchema,
  mapSpecSchema,
  type MapSpec,
} from "./map-spec";

/** Raw lines appended inside each skeleton section after structured emission. */
export const sectionVerbatimSchema = z.object({
  header: z.string().default(""),
  playerSetup: z.string().default(""),
  landGeneration: z.string().default(""),
  elevationGeneration: z.string().default(""),
  cliffGeneration: z.string().default(""),
  terrainGeneration: z.string().default(""),
  connectionGeneration: z.string().default(""),
  objectsGeneration: z.string().default(""),
});

export type SectionVerbatim = z.infer<typeof sectionVerbatimSchema>;

/** Guide skeleton-aligned studio state: structured core MapSpec plus escape hatches. */
export const rmsStudioModelSchema = z.object({
  core: mapSpecSchema,
  sectionVerbatim: sectionVerbatimSchema.default(() => ({
    header: "",
    playerSetup: "",
    landGeneration: "",
    elevationGeneration: "",
    cliffGeneration: "",
    terrainGeneration: "",
    connectionGeneration: "",
    objectsGeneration: "",
  })),
  /**
   * When true, emit `<CLIFF_GENERATION>` using `sectionVerbatim.cliffGeneration` body
   * (Structured cliff UI is deferred; verbatim holds full inner content.)
   */
  cliffGenerationEnabled: z.boolean().default(false),
  /**
   * `random_placement` or full body when preset is CUSTOM (excluding section header wrapper).
   */
  playerSetupPreset: z.enum(["random_placement", "custom"]).default("random_placement"),
  playerSetupCustomBody: z.string().default(""),
  /** Full `create_terrain … { … }` blocks appended after WATER/FOREST in order. */
  extraTerrainBlocks: z.array(z.string().min(1)).default([]),
  /** Full `create_object … { … }` blocks after gold/stone/tree in order. */
  extraObjectBlocks: z.array(z.string().min(1)).default([]),
  /** Text after `<OBJECTS_GENERATION>` (e.g. `<LINKING_GENERATION>`), preserved round-trip. */
  fileAppendAfterObjects: z.string().default(""),
});

export type RmsStudioModel = z.infer<typeof rmsStudioModelSchema>;

export const rmsStudioPatchSchema = z.object({
  core: mapSpecPatchSchema.optional(),
  sectionVerbatim: sectionVerbatimSchema.partial().optional(),
  cliffGenerationEnabled: z.boolean().optional(),
  playerSetupPreset: z.enum(["random_placement", "custom"]).optional(),
  playerSetupCustomBody: z.string().optional(),
  extraTerrainBlocks: z.array(z.string()).optional(),
  extraObjectBlocks: z.array(z.string()).optional(),
  fileAppendAfterObjects: z.string().optional(),
});

export type RmsStudioPatch = z.infer<typeof rmsStudioPatchSchema>;

export const defaultRmsStudioModel: RmsStudioModel = rmsStudioModelSchema.parse({
  core: defaultMapSpec,
});

export function parseRmsStudioModel(input: unknown): RmsStudioModel {
  return rmsStudioModelSchema.parse(input);
}

export function safeParseRmsStudioModel(input: unknown) {
  return rmsStudioModelSchema.safeParse(input);
}

/** MapSpec used by previews and derive helpers — canonical projection from studio. */
export function mapSpecFromStudio(studio: RmsStudioModel): MapSpec {
  return studio.core;
}

export function studioFromMapSpec(core: MapSpec): RmsStudioModel {
  return rmsStudioModelSchema.parse({
    ...defaultRmsStudioModel,
    core,
  });
}

export function mergeRmsStudioPatch(
  studio: RmsStudioModel,
  patch: RmsStudioPatch,
): RmsStudioModel {
  const sv = studio.sectionVerbatim;
  const pSv = patch.sectionVerbatim;
  return rmsStudioModelSchema.parse({
    core: patch.core ? { ...studio.core, ...patch.core } : studio.core,
    sectionVerbatim: pSv ? { ...sv, ...pSv } : sv,
    cliffGenerationEnabled: patch.cliffGenerationEnabled ?? studio.cliffGenerationEnabled,
    playerSetupPreset: patch.playerSetupPreset ?? studio.playerSetupPreset,
    playerSetupCustomBody:
      patch.playerSetupCustomBody !== undefined
        ? patch.playerSetupCustomBody
        : studio.playerSetupCustomBody,
    extraTerrainBlocks: patch.extraTerrainBlocks ?? studio.extraTerrainBlocks,
    extraObjectBlocks: patch.extraObjectBlocks ?? studio.extraObjectBlocks,
    fileAppendAfterObjects:
      patch.fileAppendAfterObjects !== undefined
        ? patch.fileAppendAfterObjects
        : studio.fileAppendAfterObjects,
  });
}
