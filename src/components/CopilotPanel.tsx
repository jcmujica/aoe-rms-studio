"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { mapSpecPatchSchema } from "@/domain/map-spec";
import { rmsStudioPatchSchema } from "@/domain/rms-studio-model";
import { useEditorStore } from "@/store/editor-store";
import { cn } from "@/lib/cn";

type ChatMessage = { role: "user" | "assistant"; content: string };

export function CopilotPanel({ className }: { className?: string }) {
  const studio = useEditorStore((s) => s.studio);
  const patchSpec = useEditorStore((s) => s.patchSpec);
  const patchStudio = useEditorStore((s) => s.patchStudio);
  const activeKey = useEditorStore((s) => s.activeControlKey);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pendingStudioPatch, setPendingStudioPatch] = useState<Record<
    string,
    unknown
  > | null>(null);

  const chat = useMutation({
    mutationFn: async (history: ChatMessage[]) => {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history,
          rmsStudio: studio,
          activeControlKey: activeKey,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        patch?: Record<string, unknown>;
        studioPatch?: Record<string, unknown>;
      };
      if (!res.ok) throw new Error(data.error ?? "Chat request failed");
      return data;
    },
    onSuccess: (data) => {
      setMessages((m) => [...m, { role: "assistant", content: data.reply ?? "" }]);
      const mergedStudio: Record<string, unknown> = { ...(data.studioPatch ?? {}) };
      if (data.patch && Object.keys(data.patch).length > 0) {
        mergedStudio.core =
          typeof mergedStudio.core === "object" && mergedStudio.core
            ? { ...(mergedStudio.core as object), ...(data.patch as object) }
            : data.patch;
      }
      if (Object.keys(mergedStudio).length > 0) {
        setPendingStudioPatch(mergedStudio);
      }
    },
    onError: (e: Error) => {
      setMessages((m) => [...m, { role: "assistant", content: `Error: ${e.message}` }]);
    },
  });

  function send() {
    const q = input.trim();
    if (!q) return;
    const next = [...messages, { role: "user" as const, content: q }];
    setMessages(next);
    setInput("");
    chat.mutate(next);
  }

  function applyPendingPatch() {
    if (!pendingStudioPatch) return;
    const studioTry = rmsStudioPatchSchema.safeParse(pendingStudioPatch);
    if (studioTry.success && Object.keys(studioTry.data).length > 0) {
      patchStudio(studioTry.data);
      setPendingStudioPatch(null);
      return;
    }
    const legacy = mapSpecPatchSchema.safeParse(pendingStudioPatch);
    if (legacy.success && Object.keys(legacy.data).length > 0) patchSpec(legacy.data);
    setPendingStudioPatch(null);
  }

  return (
    <aside
      className={cn(
        "flex h-full w-[320px] shrink-0 flex-col border-l border-zinc-200 bg-zinc-50",
        className,
      )}
    >
      <header className="border-b border-zinc-200 bg-white px-3 py-2">
        <h2 className="text-sm font-semibold text-zinc-900">Copilot</h2>
        <p className="text-[11px] text-zinc-500">
          The markdown under <code className="text-[10px]">kb/</code> is chunked into{" "}
          <code className="text-[10px]">kb/.index/index.json</code> by{" "}
          <code className="text-[10px]">pnpm kb:ingest</code> (local, no Supabase required).
          Optional Supabase if you set env vars. Needs <code className="text-[10px]">OPENAI_API_KEY</code>.
        </p>
      </header>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-2">
        {messages.length === 0 ? (
          <p className="rounded-md border border-dashed border-zinc-300 bg-white px-2 py-3 text-xs text-zinc-600">
            Ask about RMS or your settings. Answers use snippets from the indexed corpus in{" "}
            <code className="text-[10px]">kb/</code> when retrieval is configured — that corpus
            exists to ground the copilot, not to replace your own reading. Optional patch
            suggestions appear below for confirmation (MapSpec patch and/or RMS studio patch).
          </p>
        ) : (
          messages.map((msg, i) => (
            <div
              key={`${i}-${msg.role}`}
              className={cn(
                "rounded-lg px-2 py-1.5 text-xs leading-relaxed",
                msg.role === "user"
                  ? "ml-4 bg-zinc-900 text-zinc-50"
                  : "mr-4 border border-zinc-200 bg-white text-zinc-800",
              )}
            >
              {msg.content}
            </div>
          ))
        )}
      </div>
      {pendingStudioPatch ? (
        <div className="border-t border-amber-200 bg-amber-50 p-2 text-xs">
          <p className="mb-1 font-medium text-amber-950">Suggested patch</p>
          <pre className="mb-2 max-h-24 overflow-auto rounded bg-white p-1 text-[10px] text-zinc-800">
            {JSON.stringify(pendingStudioPatch, null, 2)}
          </pre>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-md bg-amber-800 px-2 py-1 text-[11px] font-medium text-white"
              onClick={applyPendingPatch}
            >
              Apply (validates with Zod)
            </button>
            <button
              type="button"
              className="rounded-md border border-amber-900/30 px-2 py-1 text-[11px]"
              onClick={() => setPendingStudioPatch(null)}
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}
      <div className="border-t border-zinc-200 bg-white p-2">
        <textarea
          className="mb-2 min-h-[64px] w-full resize-none rounded-md border border-zinc-300 p-2 text-xs"
          placeholder="Ask a question…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
        <button
          type="button"
          disabled={chat.isPending}
          onClick={send}
          className="w-full rounded-md bg-zinc-900 py-2 text-xs font-medium text-white disabled:opacity-50"
        >
          {chat.isPending ? "Thinking…" : "Send"}
        </button>
      </div>
    </aside>
  );
}
