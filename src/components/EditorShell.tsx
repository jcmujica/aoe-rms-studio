"use client";

import { useRef } from "react";
import { ControlPanel } from "@/components/ControlPanel";
import { CopilotPanel } from "@/components/CopilotPanel";
import { MapPreviewCanvas } from "@/components/MapPreviewCanvas";
import { RmsSourcePanel } from "@/components/RmsSourcePanel";
import { useEditorStore } from "@/store/editor-store";

export function EditorShell() {
  const fileRef = useRef<HTMLInputElement>(null);
  const reset = useEditorStore((s) => s.reset);
  const importFromRmsText = useEditorStore((s) => s.importFromRmsText);
  const getRmsText = useEditorStore((s) => s.getRmsText);
  const spec = useEditorStore((s) => s.studio.core);

  function exportDownload() {
    const blob = new Blob([getRmsText()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safe = spec.name.replace(/[^\w\-]+/g, "_").slice(0, 64) || "map";
    a.download = `${safe}.rms`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copyRms() {
    await navigator.clipboard.writeText(getRmsText());
  }

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col bg-zinc-100">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-200 bg-white px-3 py-2">
        <div>
          <h1 className="text-sm font-semibold text-zinc-900">
            AoE II RMS Studio
          </h1>
          <p className="text-[11px] text-zinc-500">
            Controls + generated RMS pane + editable append tail; heuristic preview.
            Copilot uses indexed <code className="text-[10px]">kb/</code> for the AI only.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".rms,text/plain"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const reader = new FileReader();
              reader.onload = () =>
                importFromRmsText(String(reader.result ?? ""));
              reader.readAsText(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-xs font-medium text-zinc-800"
            onClick={() => fileRef.current?.click()}
          >
            Import .rms
          </button>
          <button
            type="button"
            className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-xs font-medium text-zinc-800"
            onClick={exportDownload}
          >
            Export .rms
          </button>
          <button
            type="button"
            className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-xs font-medium text-zinc-800"
            onClick={() => void copyRms()}
          >
            Copy RMS
          </button>
          <button
            type="button"
            className="rounded-md border border-red-200 bg-red-50 px-2 py-1.5 text-xs font-medium text-red-900"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <ControlPanel />
        <main className="flex min-w-0 flex-1 flex-col items-center overflow-auto p-4">
          <div className="flex w-full shrink-0 flex-col items-center">
            <MapPreviewCanvas />
          </div>
          <div className="flex w-full flex-1 flex-col items-center pb-6">
            <RmsSourcePanel />
          </div>
        </main>
        <CopilotPanel />
      </div>
    </div>
  );
}
