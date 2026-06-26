// Database enum types matching supabase/schema.sql

export const CUSTOMER_TYPES = [
  "OEM",
  "Tier 1 Supplier",
  "Tier 2 Supplier",
  "Aftermarket",
  "Dealer / Distributor",
  "Fleet Operator",
  "Rental Company",
  "Leasing Company",
  "Insurance",
  "Finance",
  "Other",
] as const;
export type CustomerType = (typeof CUSTOMER_TYPES)[number];

export const SECTORS = [
  "Passenger Cars",
  "Commercial Vehicles",
  "Motorcycles",
  "Agricultural",
  "Construction",
  "Material Handling",
  "Marine",
  "Aviation",
  "Rail",
  "Defence",
  "Energy",
  "Other",
] as const;
export type Sector = (typeof SECTORS)[number];

export const BUSINESS_FOCUSES = [
  "Manufacturing",
  "Distribution",
  "Retail",
  "Fleet Management",
  "Rental / Leasing",
  "Insurance / Finance",
  "Aftermarket Services",
  "Technology / Software",
  "Consulting",
  "Other",
] as const;
export type BusinessFocus = (typeof BUSINESS_FOCUSES)[number];

export const RESEARCH_STATUSES = [
  "Not started",
  "In progress",
  "Completed",
  "Failed",
  "Needs review",
] as const;
export type ResearchStatus = (typeof RESEARCH_STATUSES)[number];

export const DATA_CONFIDENCES = [
  "Confirmed",
  "High",
  "Medium",
  "Low",
  "Do not use",
] as const;
export type DataConfidence = (typeof DATA_CONFIDENCES)[number];

export const DMU_ROLES = [
  "Decision Maker",
  "Influencer",
  "Champion",
  "Gatekeeper",
  "End User",
  "Unknown",
] as const;
export type DmuRole = (typeof DMU_ROLES)[number];

export const EMAIL_STATUSES = [
  "Not searched",
  "Exact public found",
  "Verified",
  "Pattern high",
  "Pattern medium",
  "Pattern low",
  "Catch-all / unknown",
  "Risky",
  "Not found",
  "Do not use",
] as const;
export type EmailStatus = (typeof EMAIL_STATUSES)[number];

export const REVIEW_STATUSES = [
  "New",
  "Needs review",
  "Approved",
  "Rejected",
  "Synced to HubSpot",
  "Suppressed",
] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export const SOURCE_TYPES = [
  "Company website",
  "LinkedIn",
  "Press release",
  "News article",
  "Government registry",
  "Industry directory",
  "Conference / event",
  "Job posting",
  "Social media",
  "WHOIS / DNS",
  "Email verification",
  "Manual entry",
  "CSV import",
  "Other",
] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

export const PATTERN_TYPES = [
  "first.last",
  "firstlast",
  "flast",
  "first",
  "first_last",
  "last.first",
  "lastfirst",
  "f.last",
  "firstl",
  "unknown",
] as const;
export type PatternType = (typeof PATTERN_TYPES)[number];

export const RUN_TYPES = [
  "Company research",
  "Contact research",
  "Email discovery",
  "Pattern detection",
  "Email verification",
  "Segmentation",
  "Bulk enrichment",
] as const;
export type RunType = (typeof RUN_TYPES)[number];

export const RUN_STATUSES = [
  "Pending",
  "Running",
  "Completed",
  "Failed",
  "Cancelled",
] as const;
export type RunStatus = (typeof RUN_STATUSES)[number];

export const SUPPRESSION_TYPES = [
  "Email",
  "Domain",
  "Company",
  "Contact",
] as const;
export type SuppressionType = (typeof SUPPRESSION_TYPES)[number];

export const EXPORT_TYPES = [
  "Companies",
  "Contacts",
  "HubSpot companies",
  "HubSpot contacts",
  "Evidence",
  "Full export",
] as const;
export type ExportType = (typeof EXPORT_TYPES)[number];

export const EXPORT_STATUSES = [
  "Pending",
  "Processing",
  "Completed",
  "Failed",
] as const;
export type ExportStatus = (typeof EXPORT_STATUSES)[number];

export const ENTITY_TYPES = ["company", "contact", "email_pattern"] as const;
export type EntityType = (typeof ENTITY_TYPES)[number];

export const LEAD_SOURCES = [
  "Manual",
  "CSV import",
  "Research run",
  "Referral",
  "Event",
  "Inbound",
  "Other",
] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export const CONTACT_SOURCES = [
  "Manual",
  "CSV import",
  "Research run",
  "LinkedIn",
  "Company website",
  "Other",
] as const;
export type ContactSource = (typeof CONTACT_SOURCES)[number];

// Row types
export interface Company {
  id: string;
  company_name: string;
  domain: string | null;
  website: string | null;
  country: string | null;
  city: string | null;
  annual_revenue: number | null;
  number_of_employees: number | null;
  customer_type: CustomerType | null;
  sector: Sector | null;
  business_focus: BusinessFocus | null;
  market_detail: string | null;
  model_opportunity: string | null;
  lead_source: LeadSource | null;
  research_status: ResearchStatus | null;
  data_confidence: DataConfidence | null;
  hubspot_company_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  company_id: string | null;
  first_name: string | null;
  last_name: string | null;
  full_name: string | null;
  job_title: string | null;
  dmu_role: DmuRole | null;
  linkedin_url: string | null;
  email: string | null;
  email_status: EmailStatus | null;
  email_confidence: DataConfidence | null;
  email_source: string | null;
  email_pattern: string | null;
  phone: string | null;
  contact_source: ContactSource | null;
  review_status: ReviewStatus | null;
  hubspot_contact_id: string | null;
  created_at: string;
  updated_at: string;
  company?: Company | null;
}

export interface Evidence {
  id: string;
  entity_type: EntityType;
  entity_id: string;
  source_url: string | null;
  source_domain: string | null;
  source_type: SourceType | null;
  extracted_text: string | null;
  extracted_value: string | null;
  confidence: DataConfidence | null;
  checked_at: string | null;
  created_at: string;
}

export interface EmailPattern {
  id: string;
  company_id: string | null;
  domain: string;
  pattern_type: PatternType | null;
  example_email: string | null;
  example_source_url: string | null;
  confidence: DataConfidence | null;
  verified_count: number | null;
  public_example_count: number | null;
  created_at: string;
  updated_at: string;
}

export interface ResearchRun {
  id: string;
  run_type: RunType;
  input_query: string | null;
  target_company_id: string | null;
  target_contact_id: string | null;
  status: RunStatus | null;
  result_summary: string | null;
  sources_checked: number | null;
  records_created: number | null;
  records_updated: number | null;
  error_message: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface SuppressionEntry {
  id: string;
  type: SuppressionType;
  value: string;
  reason: string | null;
  created_at: string;
}

export interface ExportJob {
  id: string;
  export_type: ExportType;
  status: ExportStatus | null;
  file_path: string | null;
  record_count: number | null;
  created_at: string;
  completed_at: string | null;
}

export interface EmailCandidate {
  email: string;
  pattern: PatternType;
  score: number;
  confidence: DataConfidence;
  evidence: Evidence[];
  rejected?: boolean;
  rejectionReason?: string;
}
