import { create } from "zustand";
import type { MapSpec } from "@/domain/map-spec";
import { safeParseMapSpec } from "@/domain/map-spec";
import {
  defaultRmsStudioModel,
  mergeRmsStudioPatch,
  parseRmsStudioModel,
  type RmsStudioModel,
  type RmsStudioPatch,
} from "@/domain/rms-studio-model";
import { importRmsToStudio } from "@/rms/import-studio";
import { emitRms } from "@/rms/emit";

export type EditorState = {
  studio: RmsStudioModel;
  activeControlKey: string | null;
  importError: string | null;
  setStudio: (studio: RmsStudioModel) => void;
  patchStudio: (patch: RmsStudioPatch) => void;
  patchSpec: (partial: Partial<MapSpec>) => void;
  setActiveControlKey: (key: string | null) => void;
  setFileAppendAfterObjects: (text: string) => void;
  reset: () => void;
  importFromRmsText: (text: string) => void;
  getRmsText: () => string;
};

export const useEditorStore = create<EditorState>((set, get) => ({
  studio: defaultRmsStudioModel,
  activeControlKey: null,
  importError: null,

  setStudio: (studio) =>
    set({ studio: parseRmsStudioModel(studio), importError: null }),

  patchStudio: (patch) =>
    set((state) => {
      try {
        return { studio: mergeRmsStudioPatch(state.studio, patch), importError: null };
      } catch (e) {
        return {
          importError: e instanceof Error ? e.message : "Invalid studio patch",
        };
      }
    }),

  patchSpec: (partial) =>
    set((state) => {
      const merged = { ...state.studio.core, ...partial };
      const parsed = safeParseMapSpec(merged);
      if (!parsed.success) return { importError: parsed.error.message };
      return {
        studio: mergeRmsStudioPatch(state.studio, { core: parsed.data }),
        importError: null,
      };
    }),

  setActiveControlKey: (activeControlKey) => set({ activeControlKey }),

  setFileAppendAfterObjects: (fileAppendAfterObjects) =>
    set((state) => ({
      studio: mergeRmsStudioPatch(state.studio, { fileAppendAfterObjects }),
    })),

  reset: () =>
    set({
      studio: defaultRmsStudioModel,
      activeControlKey: null,
      importError: null,
    }),

  importFromRmsText: (text) =>
    set((state) => {
      try {
        const studio = importRmsToStudio(text, state.studio);
        return { studio: parseRmsStudioModel(studio), importError: null };
      } catch (e) {
        return {
          importError: e instanceof Error ? e.message : "Failed to parse RMS",
        };
      }
    }),

  getRmsText: () => emitRms(get().studio),
}));
