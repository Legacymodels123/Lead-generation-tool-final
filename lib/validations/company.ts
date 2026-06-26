import { z } from "zod";
import {
  CUSTOMER_TYPES,
  SECTORS,
  BUSINESS_FOCUSES,
  RESEARCH_STATUSES,
  DATA_CONFIDENCES,
  LEAD_SOURCES,
} from "@/lib/types/database";

export const companySchema = z.object({
  company_name: z.string().min(1, "Company name is required"),
  domain: z.string().nullable().optional(),
  website: z.string().url().nullable().optional().or(z.literal("")),
  country: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  annual_revenue: z.number().nullable().optional(),
  number_of_employees: z.number().int().nullable().optional(),
  customer_type: z.enum(CUSTOMER_TYPES).nullable().optional(),
  sector: z.enum(SECTORS).nullable().optional(),
  business_focus: z.enum(BUSINESS_FOCUSES).nullable().optional(),
  market_detail: z.string().nullable().optional(),
  model_opportunity: z.string().nullable().optional(),
  lead_source: z.enum(LEAD_SOURCES).nullable().optional(),
  research_status: z.enum(RESEARCH_STATUSES).nullable().optional(),
  data_confidence: z.enum(DATA_CONFIDENCES).nullable().optional(),
  hubspot_company_id: z.string().nullable().optional(),
});

export const companyUpdateSchema = companySchema.partial();

export type CompanyInput = z.infer<typeof companySchema>;
