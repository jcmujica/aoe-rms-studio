"use client";

import { useMemo } from "react";
import { useEditorStore } from "@/store/editor-store";
import { emitRms } from "@/rms/emit";
import { RmsDiagnosticsBar } from "@/components/RmsDiagnosticsBar";

export function RmsSourcePanel() {
  const studio = useEditorStore((s) => s.studio);
  const setFileAppendAfterObjects = useEditorStore((s) => s.setFileAppendAfterObjects);

  const generated = useMemo(() => emitRms({ ...studio, fileAppendAfterObjects: "" }), [studio]);

  const fullExport = useMemo(() => emitRms(studio), [studio]);

  return (
    <section className="mt-4 w-full max-w-[min(100%,56rem)] shrink-0 rounded-lg border border-zinc-200 bg-white px-3 py-2 shadow-sm">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xs font-semibold text-zinc-800">Emitted RMS</h2>
          <p className="text-[10px] text-zinc-500">
            Guide skeleton order (PLAYER → … → OBJECTS); tail field below attaches after OBJECTS.
          </p>
        </div>
      </div>
      <textarea
        readOnly
        spellCheck={false}
        aria-label="Emitted RMS from studio model without file append"
        className="mb-2 h-[min(12rem,28vh)] w-full resize-y rounded border border-zinc-200 bg-zinc-50 px-2 py-1.5 font-mono text-[10px] leading-relaxed text-zinc-800 outline-none ring-zinc-400 focus-visible:ring-2"
        value={generated}
      />

      <div className="mb-2">
        <h3 className="text-xs font-semibold text-zinc-800">File append (after OBJECTS)</h3>
        <p className="text-[10px] text-zinc-500">
          Sections such as LINKING preserved here; concatenated at export/copy.
        </p>
      </div>
      <textarea
        spellCheck={false}
        aria-label="RMS appended after OBJECTS section"
        className="mb-3 h-[min(8rem,18vh)] w-full resize-y rounded border border-zinc-300 bg-white px-2 py-1.5 font-mono text-[10px] leading-relaxed text-zinc-900 outline-none ring-zinc-400 focus-visible:ring-2"
        value={studio.fileAppendAfterObjects}
        onChange={(e) => setFileAppendAfterObjects(e.target.value)}
        placeholder=""
      />

      <RmsDiagnosticsBar rmsText={fullExport} />
    </section>
  );
}
