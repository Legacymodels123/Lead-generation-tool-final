import { z } from "zod";
import {
  DMU_ROLES,
  EMAIL_STATUSES,
  DATA_CONFIDENCES,
  REVIEW_STATUSES,
  CONTACT_SOURCES,
} from "@/lib/types/database";

export const contactSchema = z.object({
  company_id: z.string().uuid().nullable().optional(),
  first_name: z.string().nullable().optional(),
  last_name: z.string().nullable().optional(),
  full_name: z.string().nullable().optional(),
  job_title: z.string().nullable().optional(),
  dmu_role: z.enum(DMU_ROLES).nullable().optional(),
  linkedin_url: z.string().url().nullable().optional().or(z.literal("")),
  email: z.string().email().nullable().optional().or(z.literal("")),
  email_status: z.enum(EMAIL_STATUSES).nullable().optional(),
  email_confidence: z.enum(DATA_CONFIDENCES).nullable().optional(),
  email_source: z.string().nullable().optional(),
  email_pattern: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  contact_source: z.enum(CONTACT_SOURCES).nullable().optional(),
  review_status: z.enum(REVIEW_STATUSES).nullable().optional(),
  hubspot_contact_id: z.string().nullable().optional(),
});

export const contactUpdateSchema = contactSchema.partial();

export type ContactInput = z.infer<typeof contactSchema>;
