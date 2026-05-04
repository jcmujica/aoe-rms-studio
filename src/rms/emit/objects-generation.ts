import type { RmsStudioModel } from "@/domain/rms-studio-model";
import { deriveRmsParamsFromSpec } from "@/domain/spec-rms-derived";

export function emitObjectsGenerationSection(studio: RmsStudioModel): string {
  const spec = studio.core;
  const d = deriveRmsParamsFromSpec(spec);

  const forestTreeBlock =
    d.forestTerrainLandPercent > 0
      ? `
create_object ${spec.forestTreeObject} {
  number_of_objects ${d.forestTreesPerGroup}
  number_of_groups ${d.forestTreeNumberOfGroups}
  group_placement_radius 3
  set_loose_grouping
  set_gaia_object_only
  min_distance_group_placement 2
  min_distance_to_players 8
}`
      : "";

  const extraObjs = studio.extraObjectBlocks
    .map((block) => (block.endsWith("\n") ? block : `${block}\n`))
    .join("");

  const verbatim = studio.sectionVerbatim.objectsGeneration.trim();

  let inner =
    `create_object ${spec.goldMineObject} {
  number_of_objects 1
  number_of_groups ${d.goldMineNumberOfGroups}
  group_placement_radius 2
  set_tight_grouping
  set_gaia_object_only
}
create_object ${spec.stoneMineObject} {
  number_of_objects 1
  number_of_groups ${d.stoneMineNumberOfGroups}
  group_placement_radius 2
  set_tight_grouping
  set_gaia_object_only
}${forestTreeBlock}` + (extraObjs ? `\n${extraObjs}` : "");

  if (verbatim) inner += `\n${verbatim}\n`;

  return `<OBJECTS_GENERATION>
${inner.trim()}
`.trimEnd() + "\n";
}
