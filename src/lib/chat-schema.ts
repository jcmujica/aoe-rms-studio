import { z } from "zod";
import { mapSpecPatchSchema } from "@/domain/map-spec";
import { rmsStudioPatchSchema } from "@/domain/rms-studio-model";

/** LLM JSON shape for /api/chat */
export const chatResponseSchema = z.object({
  reply: z.string(),
  patch: mapSpecPatchSchema.nullable().optional(),
  studioPatch: rmsStudioPatchSchema.nullable().optional(),
});

export type ChatResponsePayload = z.infer<typeof chatResponseSchema>;
