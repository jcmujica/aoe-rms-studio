import { NextResponse } from "next/server";
import OpenAI from "openai";
import { chatResponseSchema } from "@/lib/chat-schema";
import { embedQuery } from "@/lib/embeddings";
import { matchKbChunks } from "@/lib/kb-retrieval";
import type { RmsStudioModel } from "@/domain/rms-studio-model";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return NextResponse.json(
      {
        error:
          "OPENAI_API_KEY is not configured. Add it to .env.local to enable the copilot.",
      },
      { status: 503 },
    );
  }

  let body: {
    messages?: ChatMessage[];
    /** @deprecated Prefer rmsStudio */
    mapSpec?: unknown;
    rmsStudio?: RmsStudioModel;
    activeControlKey?: string | null;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = body.messages?.filter(
    (m) => m.role === "user" || m.role === "assistant",
  ) as ChatMessage[] | undefined;
  if (!messages?.length) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const queryText = [
    lastUser?.content ?? "",
    body.activeControlKey ? `Active UI control: ${body.activeControlKey}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  let context = "";
  try {
    const emb = await embedQuery(queryText);
    const chunks = await matchKbChunks(emb, 8, { language: "en" });
    if (chunks.length) {
      context = chunks
        .map(
          (c, i) =>
            `[${i + 1}] (id=${c.id})\n${c.content.slice(0, 2000)}`,
        )
        .join("\n\n---\n\n");
    }
  } catch (e) {
    console.error("RAG retrieve failed", e);
  }

  const studioPayload = body.rmsStudio ?? { core: body.mapSpec };
  const studioJson = JSON.stringify(studioPayload, null, 0);

  const system = `You are a copilot for an Age of Empires II Random Map Script (RMS) hybrid-strict studio.
Rules:
- Answer in English.
- Use ONLY the retrieved internal corpus excerpts in CONTEXT below when they are relevant (that corpus exists to ground you, not as the user's primary documentation). If CONTEXT is empty or insufficient, say retrieval is not wired or the excerpt does not cover it — do not invent RMS directives.
- Structured core fields live under "core" in the RMS studio JSON — same MapSpec keys as before (name, minSize, maxSize, waterMixPercent, landPercent, playerLandBaseSize, playerLandTerrain, terrainBaseTerrain, forestDensityPercent, goldMineObject, stoneMineObject, forestTreeObject, goldAbundancePercent, stoneAbundancePercent, elevationStrengthPercent). integers in schema ranges.
- Optional JSON "patch": partial MapSpec (merged into studio.core).
- Optional JSON "studioPatch": shallow partial with keys core, cliffGenerationEnabled, playerSetupPreset, playerSetupCustomBody, extraTerrainBlocks, extraObjectBlocks, fileAppendAfterObjects, and/or sectionVerbatim (partial object).
- Respond as a single JSON object with keys "reply" (markdown string), optional "patch" (MapSpec partial or null), optional "studioPatch" (studio partial or null). No markdown fence around the JSON.

Current RMS Studio JSON:
${studioJson}

CONTEXT (retrieved):
${context || "(no chunks retrieved — index KB or check Supabase)"}`;

  const openai = new OpenAI({ apiKey: key });
  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_CHAT_MODEL ?? "gpt-4o-mini",
    temperature: 0.3,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: system },
      ...messages.map((m) => ({ role: m.role, content: m.content })),
    ],
  });

  const raw = completion.choices[0]?.message?.content;
  if (!raw) {
    return NextResponse.json({ error: "Empty model response" }, { status: 502 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ reply: raw, patch: undefined }, { status: 200 });
  }

  const out = chatResponseSchema.safeParse(parsed);
  if (!out.success) {
    return NextResponse.json(
      {
        reply:
          typeof parsed === "object" && parsed && "reply" in parsed
            ? String((parsed as { reply?: unknown }).reply)
            : raw,
      },
      { status: 200 },
    );
  }

  return NextResponse.json({
    reply: out.data.reply,
    patch: out.data.patch ?? undefined,
    studioPatch: out.data.studioPatch ?? undefined,
  });
}
