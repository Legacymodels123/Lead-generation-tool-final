import { z } from "zod";
import { ENTITY_TYPES, SOURCE_TYPES, DATA_CONFIDENCES } from "@/lib/types/database";

export const evidenceSchema = z.object({
  entity_type: z.enum(ENTITY_TYPES),
  entity_id: z.string().uuid(),
  source_url: z.string().url().nullable().optional(),
  source_domain: z.string().nullable().optional(),
  source_type: z.enum(SOURCE_TYPES).nullable().optional(),
  extracted_text: z.string().nullable().optional(),
  extracted_value: z.string().nullable().optional(),
  confidence: z.enum(DATA_CONFIDENCES).nullable().optional(),
});

export type EvidenceInput = z.infer<typeof evidenceSchema>;
