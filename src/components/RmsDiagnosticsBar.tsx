"use client";

import { useDeferredValue, useMemo } from "react";
import { listRmsParseDiagnostics } from "@/rms/diagnostics";

export function RmsDiagnosticsBar({ rmsText }: { rmsText: string }) {
  const deferred = useDeferredValue(rmsText);
  const diagnostics = useMemo(() => listRmsParseDiagnostics(deferred), [deferred]);

  if (!diagnostics.length) {
    return (
      <p className="text-[10px] text-emerald-700">
        RMS parse OK (aoe2-rms-parser on preprocessor-stripped script).
      </p>
    );
  }

  return (
    <div className="max-h-24 overflow-auto rounded border border-red-200 bg-red-50/80 px-2 py-1 text-[10px] text-red-950">
      <p className="mb-1 font-medium">Parse diagnostics ({diagnostics.length})</p>
      <ul className="list-inside list-disc space-y-0.5 font-mono">
        {diagnostics.slice(0, 12).map((d, i) => (
          <li key={`${d.line}:${d.col}:${i}`}>
            L{d.line}:{d.col} — {d.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
