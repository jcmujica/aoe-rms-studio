"use client";

import { useMemo, useState } from "react";
import { BASE_TERRAINS } from "@/domain/constants";
import type { MapSpec } from "@/domain/map-spec";
import { RMS_GUIDE_CAPABILITY_ROWS } from "@/domain/rms-capabilities";
import {
  RMS_GOLD_OBJECTS,
  RMS_STRAGGLER_TREE_LABELS,
  RMS_STRAGGLER_TREE_OBJECTS,
  RMS_STONE_OBJECTS,
} from "@/domain/genie-objects.generated";
import { Select } from "@/components/ui/select-field";
import { SliderField } from "@/components/ui/slider-field";
import { useEditorStore } from "@/store/editor-store";
import { cn } from "@/lib/cn";

const sections = [
  { id: "map", label: "Map" },
  { id: "terrain", label: "Terrain" },
  { id: "resources", label: "Resources" },
  { id: "sections", label: "Sections" },
  { id: "capabilities", label: "Coverage" },
] as const;

export function ControlPanel({ className }: { className?: string }) {
  const [section, setSection] =
    useState<(typeof sections)[number]["id"]>("map");
  const studio = useEditorStore((s) => s.studio);
  const patch = useEditorStore((s) => s.patchSpec);
  const patchStudio = useEditorStore((s) => s.patchStudio);
  const importError = useEditorStore((s) => s.importError);
  const setActiveControlKey = useEditorStore((s) => s.setActiveControlKey);
  const spec = studio.core;

  const terrainOpts = useMemo(
    () =>
      BASE_TERRAINS.map((t) => (
        <option key={t} value={t}>
          {t.replaceAll("_", " ")}
        </option>
      )),
    [],
  );

  const goldOpts = useMemo(
    () =>
      RMS_GOLD_OBJECTS.map((t) => (
        <option key={t} value={t}>
          {t.replaceAll("_", " ")}
        </option>
      )),
    [],
  );

  const stoneOpts = useMemo(
    () =>
      RMS_STONE_OBJECTS.map((t) => (
        <option key={t} value={t}>
          {t.replaceAll("_", " ")}
        </option>
      )),
    [],
  );

  const treeOpts = useMemo(
    () =>
      RMS_STRAGGLER_TREE_OBJECTS.map((t) => (
        <option key={t} value={t} title={RMS_STRAGGLER_TREE_LABELS[t] ?? t}>
          {t.replaceAll("_", " ")}
        </option>
      )),
    [],
  );

  function updateSectionVerbatim<K extends keyof typeof studio.sectionVerbatim>(
    key: K,
    value: string,
  ) {
    patchStudio({
      sectionVerbatim: { ...studio.sectionVerbatim, [key]: value },
    });
  }

  function commitExtrasFromText(kind: "terrain" | "object", text: string) {
    const blocks = text
      .split(/\n-{3,}\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (kind === "terrain") patchStudio({ extraTerrainBlocks: blocks });
    else patchStudio({ extraObjectBlocks: blocks });
  }

  const extraTerrainJoined = studio.extraTerrainBlocks.join("\n---\n");
  const extraObjectJoined = studio.extraObjectBlocks.join("\n---\n");

  return (
    <aside
      className={cn(
        "flex h-full w-[300px] shrink-0 flex-col border-r border-zinc-200 bg-zinc-50",
        className,
      )}
    >
      <div className="flex flex-wrap border-b border-zinc-200 bg-white px-1 pt-1">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            className={cn(
              "shrink-0 rounded-t-md px-1.5 py-2 text-[10px] font-medium transition-colors",
              section === s.id
                ? "bg-zinc-50 text-zinc-900"
                : "text-zinc-500 hover:text-zinc-800",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto p-3">
        {importError ? (
          <p className="rounded-md border border-amber-300 bg-amber-50 px-2 py-1.5 text-xs text-amber-900">
            {importError}
          </p>
        ) : null}

        {section === "map" ? (
          <>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-zinc-600" htmlFor="map-name">
                Map name
              </label>
              <input
                id="map-name"
                className="h-9 rounded-md border border-zinc-300 bg-white px-2 text-sm"
                value={spec.name}
                onChange={(e) => patch({ name: e.target.value })}
                onFocus={() => setActiveControlKey("name")}
                onBlur={() => setActiveControlKey(null)}
              />
            </div>
            <SliderField
              label="Min size (tiles)"
              min={40}
              max={480}
              unit=""
              value={spec.minSize}
              onChange={(v) => patch({ minSize: v })}
              hint="RMS #define MIN_SIZE"
            />
            <SliderField
              label="Max size (tiles)"
              min={40}
              max={480}
              unit=""
              value={spec.maxSize}
              onChange={(v) => patch({ maxSize: v })}
              hint="RMS #define MAX_SIZE"
            />
            <SliderField
              label="Land percent"
              min={10}
              max={100}
              value={spec.landPercent}
              onChange={(v) => patch({ landPercent: v })}
              hint="create_player_lands land_percent (shared across all players)."
            />
            <SliderField
              label="Player land base size"
              min={4}
              max={24}
              unit=""
              value={spec.playerLandBaseSize}
              onChange={(v) => patch({ playerLandBaseSize: v })}
              hint="create_player_lands base_size (square origin radius)."
            />
          </>
        ) : null}

        {section === "terrain" ? (
          <>
            <Select
              label="Player land terrain"
              value={spec.playerLandTerrain}
              onChange={(e) =>
                patch({
                  playerLandTerrain: e.target.value as MapSpec["playerLandTerrain"],
                })
              }
              onFocus={() => setActiveControlKey("playerLandTerrain")}
            >
              {terrainOpts}
            </Select>
            <Select
              label="Base terrain"
              value={spec.terrainBaseTerrain}
              onChange={(e) =>
                patch({
                  terrainBaseTerrain: e.target.value as MapSpec["terrainBaseTerrain"],
                })
              }
              onFocus={() => setActiveControlKey("terrainBaseTerrain")}
            >
              {terrainOpts}
            </Select>
            <SliderField
              label="Water mix (preview + RMS)"
              value={spec.waterMixPercent}
              onChange={(v) => patch({ waterMixPercent: v })}
              hint="create_terrain WATER land_percent on top of base terrain."
            />
            <SliderField
              label="Elevation strength"
              value={spec.elevationStrengthPercent}
              onChange={(v) => patch({ elevationStrengthPercent: v })}
              hint="Scales create_elevation max height and hill spread."
            />
          </>
        ) : null}

        {section === "resources" ? (
          <>
            <SliderField
              label="Forest density"
              value={spec.forestDensityPercent}
              onChange={(v) => patch({ forestDensityPercent: v })}
              hint="create_terrain FOREST + clustered straggler trees."
            />
            <Select
              label="Tree object"
              value={spec.forestTreeObject}
              onChange={(e) =>
                patch({
                  forestTreeObject: e.target.value as MapSpec["forestTreeObject"],
                })
              }
              onFocus={() => setActiveControlKey("forestTreeObject")}
            >
              {treeOpts}
            </Select>
            <Select
              label="Gold object"
              value={spec.goldMineObject}
              onChange={(e) =>
                patch({
                  goldMineObject: e.target.value as MapSpec["goldMineObject"],
                })
              }
              onFocus={() => setActiveControlKey("goldMineObject")}
            >
              {goldOpts}
            </Select>
            <Select
              label="Stone object"
              value={spec.stoneMineObject}
              onChange={(e) =>
                patch({
                  stoneMineObject: e.target.value as MapSpec["stoneMineObject"],
                })
              }
              onFocus={() => setActiveControlKey("stoneMineObject")}
            >
              {stoneOpts}
            </Select>
            <SliderField
              label="Gold abundance"
              value={spec.goldAbundancePercent}
              onChange={(v) => patch({ goldAbundancePercent: v })}
              hint="Scales create_object GOLD* number_of_groups."
            />
            <SliderField
              label="Stone abundance"
              value={spec.stoneAbundancePercent}
              onChange={(v) => patch({ stoneAbundancePercent: v })}
              hint="Scales create_object STONE* number_of_groups."
            />
          </>
        ) : null}

        {section === "sections" ? (
          <>
            <Select
              label="Player setup preset"
              value={studio.playerSetupPreset}
              onChange={(e) =>
                patchStudio({
                  playerSetupPreset:
                    e.target.value === "custom" ? "custom" : "random_placement",
                })
              }
            >
              <option value="random_placement">random_placement</option>
              <option value="custom">custom body</option>
            </Select>
            {studio.playerSetupPreset === "custom" ? (
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-medium text-zinc-600" htmlFor="ps-body">
                  Custom PLAYER_SETUP body
                </label>
                <textarea
                  id="ps-body"
                  className="min-h-[72px] w-full resize-y rounded border border-zinc-300 bg-white p-2 font-mono text-[10px]"
                  value={studio.playerSetupCustomBody}
                  onChange={(e) => patchStudio({ playerSetupCustomBody: e.target.value })}
                />
              </div>
            ) : (
              <p className="text-[10px] text-zinc-500">
                Extra lines beside <code className="text-[9px]">random_placement</code> belong in
                player verbatim (import may fill).
              </p>
            )}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-medium text-zinc-600" htmlFor="sv-hdr">
                Header verbatim (before PLAYER_SETUP)
              </label>
              <textarea
                id="sv-hdr"
                className="min-h-[52px] w-full resize-y rounded border border-zinc-300 bg-white p-2 font-mono text-[10px]"
                placeholder="# extra defines…"
                value={studio.sectionVerbatim.header}
                onChange={(e) => updateSectionVerbatim("header", e.target.value)}
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium">
              <input
                type="checkbox"
                className="rounded border-zinc-400"
                checked={studio.cliffGenerationEnabled}
                onChange={(e) => patchStudio({ cliffGenerationEnabled: e.target.checked })}
              />
              Emit &lt;CLIFF_GENERATION&gt;
            </label>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-medium text-zinc-600" htmlFor="sv-cliff">
                Cliff body (inside section)
              </label>
              <textarea
                id="sv-cliff"
                className="min-h-[64px] w-full resize-y rounded border border-zinc-300 bg-white p-2 font-mono text-[10px]"
                value={studio.sectionVerbatim.cliffGeneration}
                onChange={(e) => updateSectionVerbatim("cliffGeneration", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-medium text-zinc-600" htmlFor="sv-conn">
                CONNECTION_GENERATION body
              </label>
              <textarea
                id="sv-conn"
                className="min-h-[64px] w-full resize-y rounded border border-zinc-300 bg-white p-2 font-mono text-[10px]"
                value={studio.sectionVerbatim.connectionGeneration}
                onChange={(e) => updateSectionVerbatim("connectionGeneration", e.target.value)}
              />
            </div>

            <p className="text-[10px] text-zinc-500">
              Extra blocks: separated by line <code className="text-[9px]">---</code> (triple dash
              alone on a line). Emitted after canonical WATER / FORESTRY or gold / stone / tree.
            </p>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-medium text-zinc-600">Extra create_terrain</label>
              <textarea
                className="min-h-[80px] w-full resize-y rounded border border-zinc-300 bg-white p-2 font-mono text-[10px]"
                value={extraTerrainJoined}
                onChange={(e) => commitExtrasFromText("terrain", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-medium text-zinc-600">Extra create_object</label>
              <textarea
                className="min-h-[80px] w-full resize-y rounded border border-zinc-300 bg-white p-2 font-mono text-[10px]"
                value={extraObjectJoined}
                onChange={(e) => commitExtrasFromText("object", e.target.value)}
              />
            </div>
          </>
        ) : null}

        {section === "capabilities" ? (
          <div className="space-y-2 text-[10px] text-zinc-700">
            <p className="text-[11px] font-medium text-zinc-900">Guide skeleton vs Studio</p>
            <table className="w-full border-collapse border border-zinc-200 bg-white">
              <thead>
                <tr className="bg-zinc-100 text-left">
                  <th className="border border-zinc-200 px-1 py-0.5">Section</th>
                  <th className="border border-zinc-200 px-1 py-0.5">Level</th>
                  <th className="border border-zinc-200 px-1 py-0.5">Notes</th>
                </tr>
              </thead>
              <tbody>
                {RMS_GUIDE_CAPABILITY_ROWS.map((row) => (
                  <tr key={row.section}>
                    <td className="border border-zinc-200 px-1 py-0.5 font-medium">{row.section}</td>
                    <td className="border border-zinc-200 px-1 py-0.5">{row.level}</td>
                    <td className="border border-zinc-200 px-1 py-0.5">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
