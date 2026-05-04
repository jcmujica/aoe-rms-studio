"use client";

import { useEffect, useRef } from "react";
import { useEditorStore } from "@/store/editor-store";
import { computePreviewGrid } from "@/preview/map-preview-model";
import { derivePreviewSpecFromStudio, PREVIEW_APPROXIMATES } from "@/preview/studio-preview";
import { cn } from "@/lib/cn";

export function MapPreviewCanvas({
  className,
  seed = 42,
}: {
  className?: string;
  seed?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spec = derivePreviewSpecFromStudio(useEditorStore((s) => s.studio));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grid = 64;
    const { colors } = computePreviewGrid(spec, { seed, gridSize: grid });

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    const css = 420;
    canvas.style.width = `${css}px`;
    canvas.style.height = `${css}px`;
    canvas.width = Math.floor(css * dpr);
    canvas.height = Math.floor(css * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cell = css / grid;
    for (let y = 0; y < grid; y++) {
      for (let x = 0; x < grid; x++) {
        ctx.fillStyle = colors[y][x];
        ctx.fillRect(x * cell, y * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
    ctx.strokeStyle = "rgba(0,0,0,0.06)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= grid; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cell, 0);
      ctx.lineTo(i * cell, css);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cell);
      ctx.lineTo(css, i * cell);
      ctx.stroke();
    }
  }, [spec, seed]);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white p-4 shadow-sm",
        className,
      )}
    >
      <canvas ref={canvasRef} className="rounded-md border border-zinc-100" />
      <p className="mt-3 max-w-md text-center text-xs text-zinc-500">
        <strong className="text-zinc-700">Preview approximates</strong>:{" "}
        {PREVIEW_APPROXIMATES.join("; ")} — not cliffs, linking, connections, conditionals,
        or extra directives. Layout is heuristic noise; exported{" "}
        <code className="rounded bg-zinc-100 px-1">.rms</code> is authoritative.
      </p>
      <div className="mt-2 flex max-w-lg flex-wrap justify-center gap-x-3 gap-y-1 text-[10px] text-zinc-600">
        <Legend swatch="#3a7ca5" label="Water" />
        <Legend swatch="#6b9e3e" label="Open terrain" />
        <Legend swatch="#5a8a32" label="Player land" />
        <Legend swatch="#2d5a27" label="Forest" />
        <Legend swatch="#d4af37" label="Gold" />
        <Legend swatch="#9e9e9e" label="Stone" />
        <Legend swatch="#c45c2a" label="TC" />
      </div>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span
        className="inline-block size-3 rounded-sm border border-zinc-300"
        style={{ background: swatch }}
      />
      {label}
    </span>
  );
}
