-- Legacy Lead Intelligence — Database Schema
-- Run in Supabase SQL Editor

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- ENUMS
-- ============================================================

-- HubSpot Customer Type
CREATE TYPE customer_type AS ENUM (
  'OEM',
  'Tier 1 Supplier',
  'Tier 2 Supplier',
  'Aftermarket',
  'Dealer / Distributor',
  'Fleet Operator',
  'Rental Company',
  'Leasing Company',
  'Insurance',
  'Finance',
  'Other'
);

-- HubSpot Sector
CREATE TYPE sector AS ENUM (
  'Passenger Cars',
  'Commercial Vehicles',
  'Motorcycles',
  'Agricultural',
  'Construction',
  'Material Handling',
  'Marine',
  'Aviation',
  'Rail',
  'Defence',
  'Energy',
  'Other'
);

-- HubSpot Business Focus
CREATE TYPE business_focus AS ENUM (
  'Manufacturing',
  'Distribution',
  'Retail',
  'Fleet Management',
  'Rental / Leasing',
  'Insurance / Finance',
  'Aftermarket Services',
  'Technology / Software',
  'Consulting',
  'Other'
);

-- Research status
CREATE TYPE research_status AS ENUM (
  'Not started',
  'In progress',
  'Completed',
  'Failed',
  'Needs review'
);

-- Data confidence
CREATE TYPE data_confidence AS ENUM (
  'Confirmed',
  'High',
  'Medium',
  'Low',
  'Do not use'
);

-- DMU roles
CREATE TYPE dmu_role AS ENUM (
  'Decision Maker',
  'Influencer',
  'Champion',
  'Gatekeeper',
  'End User',
  'Unknown'
);

-- Email status
CREATE TYPE email_status AS ENUM (
  'Not searched',
  'Exact public found',
  'Verified',
  'Pattern high',
  'Pattern medium',
  'Pattern low',
  'Catch-all / unknown',
  'Risky',
  'Not found',
  'Do not use'
);

-- Review status
CREATE TYPE review_status AS ENUM (
  'New',
  'Needs review',
  'Approved',
  'Rejected',
  'Synced to HubSpot',
  'Suppressed'
);

-- Source types
CREATE TYPE source_type AS ENUM (
  'Company website',
  'LinkedIn',
  'Press release',
  'News article',
  'Government registry',
  'Industry directory',
  'Conference / event',
  'Job posting',
  'Social media',
  'WHOIS / DNS',
  'Email verification',
  'Manual entry',
  'CSV import',
  'Other'
);

-- Pattern types
CREATE TYPE pattern_type AS ENUM (
  'first.last',
  'firstlast',
  'flast',
  'first',
  'first_last',
  'last.first',
  'lastfirst',
  'f.last',
  'firstl',
  'unknown'
);

-- Research run types
CREATE TYPE run_type AS ENUM (
  'Company research',
  'Contact research',
  'Email discovery',
  'Pattern detection',
  'Email verification',
  'Segmentation',
  'Bulk enrichment'
);

-- Research run status
CREATE TYPE run_status AS ENUM (
  'Pending',
  'Running',
  'Completed',
  'Failed',
  'Cancelled'
);

-- Suppression types
CREATE TYPE suppression_type AS ENUM (
  'Email',
  'Domain',
  'Company',
  'Contact'
);

-- Export types
CREATE TYPE export_type AS ENUM (
  'Companies',
  'Contacts',
  'HubSpot companies',
  'HubSpot contacts',
  'Evidence',
  'Full export'
);

-- Export status
CREATE TYPE export_status AS ENUM (
  'Pending',
  'Processing',
  'Completed',
  'Failed'
);

-- Entity types for evidence
CREATE TYPE entity_type AS ENUM (
  'company',
  'contact',
  'email_pattern'
);

-- Lead source
CREATE TYPE lead_source AS ENUM (
  'Manual',
  'CSV import',
  'Research run',
  'Referral',
  'Event',
  'Inbound',
  'Other'
);

-- Contact source
CREATE TYPE contact_source AS ENUM (
  'Manual',
  'CSV import',
  'Research run',
  'LinkedIn',
  'Company website',
  'Other'
);

-- ============================================================
-- TABLES
-- ============================================================

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  domain TEXT,
  website TEXT,
  country TEXT,
  city TEXT,
  annual_revenue NUMERIC,
  number_of_employees INTEGER,
  customer_type customer_type,
  sector sector,
  business_focus business_focus,
  market_detail TEXT,
  model_opportunity TEXT,
  lead_source lead_source DEFAULT 'Manual',
  research_status research_status DEFAULT 'Not started',
  data_confidence data_confidence DEFAULT 'Low',
  hubspot_company_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  first_name TEXT,
  last_name TEXT,
  full_name TEXT,
  job_title TEXT,
  dmu_role dmu_role DEFAULT 'Unknown',
  linkedin_url TEXT,
  email TEXT,
  email_status email_status DEFAULT 'Not searched',
  email_confidence data_confidence DEFAULT 'Do not use',
  email_source TEXT,
  email_pattern TEXT,
  phone TEXT,
  contact_source contact_source DEFAULT 'Manual',
  review_status review_status DEFAULT 'New',
  hubspot_contact_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE evidence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entity_type entity_type NOT NULL,
  entity_id UUID NOT NULL,
  source_url TEXT,
  source_domain TEXT,
  source_type source_type DEFAULT 'Other',
  extracted_text TEXT,
  extracted_value TEXT,
  confidence data_confidence DEFAULT 'Low',
  checked_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE email_patterns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  domain TEXT NOT NULL,
  pattern_type pattern_type DEFAULT 'unknown',
  example_email TEXT,
  example_source_url TEXT,
  confidence data_confidence DEFAULT 'Low',
  verified_count INTEGER DEFAULT 0,
  public_example_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE research_runs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  run_type run_type NOT NULL,
  input_query TEXT,
  target_company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  target_contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  status run_status DEFAULT 'Pending',
  result_summary TEXT,
  sources_checked INTEGER DEFAULT 0,
  records_created INTEGER DEFAULT 0,
  records_updated INTEGER DEFAULT 0,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE suppression_list (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type suppression_type NOT NULL,
  value TEXT NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE export_jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  export_type export_type NOT NULL,
  status export_status DEFAULT 'Pending',
  file_path TEXT,
  record_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_companies_domain ON companies(domain);
CREATE INDEX idx_companies_name ON companies(company_name);
CREATE INDEX idx_companies_research_status ON companies(research_status);
CREATE INDEX idx_companies_customer_type ON companies(customer_type);
CREATE INDEX idx_companies_sector ON companies(sector);

CREATE INDEX idx_contacts_company_id ON contacts(company_id);
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_review_status ON contacts(review_status);
CREATE INDEX idx_contacts_email_status ON contacts(email_status);
CREATE INDEX idx_contacts_full_name ON contacts(full_name);

CREATE INDEX idx_evidence_entity ON evidence(entity_type, entity_id);
CREATE INDEX idx_evidence_source_domain ON evidence(source_domain);

CREATE INDEX idx_email_patterns_company_id ON email_patterns(company_id);
CREATE INDEX idx_email_patterns_domain ON email_patterns(domain);

CREATE INDEX idx_research_runs_status ON research_runs(status);
CREATE INDEX idx_research_runs_type ON research_runs(run_type);
CREATE INDEX idx_research_runs_company ON research_runs(target_company_id);

CREATE INDEX idx_suppression_value ON suppression_list(value);
CREATE INDEX idx_suppression_type ON suppression_list(type);

CREATE INDEX idx_export_jobs_status ON export_jobs(status);

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER companies_updated_at
  BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER contacts_updated_at
  BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER email_patterns_updated_at
  BEFORE UPDATE ON email_patterns
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppression_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE export_jobs ENABLE ROW LEVEL SECURITY;

-- Authenticated users can read/write all tables
CREATE POLICY "Authenticated users can select companies"
  ON companies FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert companies"
  ON companies FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update companies"
  ON companies FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete companies"
  ON companies FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can select contacts"
  ON contacts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert contacts"
  ON contacts FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update contacts"
  ON contacts FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete contacts"
  ON contacts FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can select evidence"
  ON evidence FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert evidence"
  ON evidence FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update evidence"
  ON evidence FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete evidence"
  ON evidence FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can select email_patterns"
  ON email_patterns FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert email_patterns"
  ON email_patterns FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update email_patterns"
  ON email_patterns FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete email_patterns"
  ON email_patterns FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can select research_runs"
  ON research_runs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert research_runs"
  ON research_runs FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update research_runs"
  ON research_runs FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete research_runs"
  ON research_runs FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can select suppression_list"
  ON suppression_list FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert suppression_list"
  ON suppression_list FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update suppression_list"
  ON suppression_list FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete suppression_list"
  ON suppression_list FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can select export_jobs"
  ON export_jobs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can insert export_jobs"
  ON export_jobs FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update export_jobs"
  ON export_jobs FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete export_jobs"
  ON export_jobs FOR DELETE TO authenticated USING (true);

-- Service role bypass (for API routes using service key)
-- Note: service_role bypasses RLS by default in Supabase
