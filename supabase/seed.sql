-- Legacy Lead Intelligence — Seed Data
-- Run after schema.sql

-- ============================================================
-- DEMO COMPANIES
-- ============================================================

INSERT INTO companies (
  id, company_name, domain, website, country, city,
  annual_revenue, number_of_employees, customer_type, sector,
  business_focus, market_detail, model_opportunity, lead_source,
  research_status, data_confidence
) VALUES
(
  'a1000001-0001-4000-8000-000000000001',
  'Holland Oto BV',
  'hollandoto.com',
  'https://www.hollandoto.com',
  'Netherlands',
  'Amsterdam',
  45000000,
  120,
  'OEM',
  'Passenger Cars',
  'Manufacturing',
  'European automotive OEM specialising in premium vehicle platforms',
  'Legacy model lifecycle extension and parts continuity',
  'Manual',
  'Completed',
  'High'
),
(
  'a1000001-0001-4000-8000-000000000002',
  'Legacy Models Group',
  'legacymodels.com',
  'https://www.legacymodels.com',
  'United Kingdom',
  'London',
  28000000,
  85,
  'Aftermarket',
  'Passenger Cars',
  'Aftermarket Services',
  'Classic and legacy vehicle parts distribution across EMEA',
  'Platform modernisation and digital catalogue',
  'Manual',
  'Completed',
  'Confirmed'
),
(
  'a1000001-0001-4000-8000-000000000003',
  'Nordic Fleet Solutions AB',
  'nordicfleet.se',
  'https://www.nordicfleet.se',
  'Sweden',
  'Stockholm',
  120000000,
  450,
  'Fleet Operator',
  'Commercial Vehicles',
  'Fleet Management',
  'Large commercial fleet operator across Scandinavia',
  'Telematics integration and legacy fleet support',
  'Research run',
  'In progress',
  'Medium'
),
(
  'a1000001-0001-4000-8000-000000000004',
  'RheinAuto Components GmbH',
  'rheinauto.de',
  'https://www.rheinauto.de',
  'Germany',
  'Munich',
  89000000,
  320,
  'Tier 1 Supplier',
  'Passenger Cars',
  'Manufacturing',
  'Precision automotive components for European OEMs',
  'Supply chain digitisation',
  'CSV import',
  'Not started',
  'Low'
),
(
  'a1000001-0001-4000-8000-000000000005',
  'Benelux Mobility Partners',
  'beneluxmobility.nl',
  'https://www.beneluxmobility.nl',
  'Netherlands',
  'Rotterdam',
  35000000,
  95,
  'Leasing Company',
  'Passenger Cars',
  'Rental / Leasing',
  'Corporate vehicle leasing across Benelux region',
  'EV transition and legacy fleet management',
  'Event',
  'Needs review',
  'Medium'
);

-- ============================================================
-- DEMO CONTACTS
-- ============================================================

INSERT INTO contacts (
  id, company_id, first_name, last_name, full_name, job_title,
  dmu_role, linkedin_url, email, email_status, email_confidence,
  email_source, email_pattern, phone, contact_source, review_status
) VALUES
(
  'b2000001-0001-4000-8000-000000000001',
  'a1000001-0001-4000-8000-000000000001',
  'Jan', 'de Vries', 'Jan de Vries',
  'Chief Executive Officer',
  'Decision Maker',
  'https://www.linkedin.com/in/jandevries',
  'j.devries@hollandoto.com',
  'Exact public found',
  'High',
  'Company website',
  'flast',
  '+31 20 123 4567',
  'Manual',
  'Approved'
),
(
  'b2000001-0001-4000-8000-000000000002',
  'a1000001-0001-4000-8000-000000000001',
  'Sophie', 'Bakker', 'Sophie Bakker',
  'Head of Procurement',
  'Influencer',
  'https://www.linkedin.com/in/sophiebakker',
  's.bakker@hollandoto.com',
  'Pattern high',
  'High',
  'Pattern detection',
  'flast',
  NULL,
  'Research run',
  'Needs review'
),
(
  'b2000001-0001-4000-8000-000000000003',
  'a1000001-0001-4000-8000-000000000002',
  'James', 'Mitchell', 'James Mitchell',
  'Managing Director',
  'Decision Maker',
  'https://www.linkedin.com/in/jamesmitchell',
  'james.mitchell@legacymodels.com',
  'Verified',
  'Confirmed',
  'Email verification',
  'first.last',
  '+44 20 7946 0958',
  'Manual',
  'Synced to HubSpot'
),
(
  'b2000001-0001-4000-8000-000000000004',
  'a1000001-0001-4000-8000-000000000003',
  'Erik', 'Lindqvist', 'Erik Lindqvist',
  'Fleet Operations Manager',
  'Champion',
  NULL,
  'erik.lindqvist@nordicfleet.se',
  'Pattern medium',
  'Medium',
  'Pattern detection',
  'first.last',
  NULL,
  'Research run',
  'New'
),
(
  'b2000001-0001-4000-8000-000000000005',
  'a1000001-0001-4000-8000-000000000004',
  'Klaus', 'Weber', 'Klaus Weber',
  'VP Sales',
  'Decision Maker',
  NULL,
  NULL,
  'Not searched',
  'Do not use',
  NULL,
  NULL,
  '+49 89 123 4567',
  'CSV import',
  'New'
),
(
  'b2000001-0001-4000-8000-000000000006',
  'a1000001-0001-4000-8000-000000000005',
  'Marieke', 'van Dijk', 'Marieke van Dijk',
  'Commercial Director',
  'Decision Maker',
  'https://www.linkedin.com/in/mariekevandijk',
  'marieke@beneluxmobility.nl',
  'Exact public found',
  'High',
  'Company website',
  'first',
  NULL,
  'Manual',
  'Approved'
);

-- ============================================================
-- DEMO EVIDENCE
-- ============================================================

INSERT INTO evidence (
  entity_type, entity_id, source_url, source_domain, source_type,
  extracted_text, extracted_value, confidence
) VALUES
(
  'contact',
  'b2000001-0001-4000-8000-000000000001',
  'https://www.hollandoto.com/about/leadership',
  'hollandoto.com',
  'Company website',
  'Jan de Vries — Chief Executive Officer — j.devries@hollandoto.com',
  'j.devries@hollandoto.com',
  'High'
),
(
  'contact',
  'b2000001-0001-4000-8000-000000000003',
  'https://www.legacymodels.com/team',
  'legacymodels.com',
  'Company website',
  'James Mitchell, Managing Director — james.mitchell@legacymodels.com',
  'james.mitchell@legacymodels.com',
  'Confirmed'
),
(
  'company',
  'a1000001-0001-4000-8000-000000000001',
  'https://www.hollandoto.com',
  'hollandoto.com',
  'Company website',
  'Holland Oto BV — Amsterdam, Netherlands — Automotive OEM',
  'Holland Oto BV',
  'High'
);

-- ============================================================
-- DEMO EMAIL PATTERNS
-- ============================================================

INSERT INTO email_patterns (
  company_id, domain, pattern_type, example_email, example_source_url,
  confidence, verified_count, public_example_count
) VALUES
(
  'a1000001-0001-4000-8000-000000000001',
  'hollandoto.com',
  'flast',
  'j.devries@hollandoto.com',
  'https://www.hollandoto.com/about/leadership',
  'High',
  1,
  2
),
(
  'a1000001-0001-4000-8000-000000000002',
  'legacymodels.com',
  'first.last',
  'james.mitchell@legacymodels.com',
  'https://www.legacymodels.com/team',
  'Confirmed',
  2,
  3
),
(
  'a1000001-0001-4000-8000-000000000003',
  'nordicfleet.se',
  'first.last',
  'erik.lindqvist@nordicfleet.se',
  NULL,
  'Medium',
  0,
  1
);

-- ============================================================
-- DEMO RESEARCH RUNS
-- ============================================================

INSERT INTO research_runs (
  run_type, input_query, target_company_id, status,
  result_summary, sources_checked, records_created, records_updated,
  created_at, completed_at
) VALUES
(
  'Company research',
  'Holland Oto BV automotive OEM Netherlands',
  'a1000001-0001-4000-8000-000000000001',
  'Completed',
  'Found company website, leadership page, and 2 public email addresses',
  8,
  1,
  0,
  NOW() - INTERVAL '3 days',
  NOW() - INTERVAL '3 days' + INTERVAL '45 seconds'
),
(
  'Email discovery',
  'Sophie Bakker hollandoto.com procurement',
  'a1000001-0001-4000-8000-000000000001',
  'Completed',
  'Generated pattern-based candidate s.bakker@hollandoto.com with high confidence',
  5,
  0,
  1,
  NOW() - INTERVAL '1 day',
  NOW() - INTERVAL '1 day' + INTERVAL '30 seconds'
),
(
  'Company research',
  'Nordic Fleet Solutions AB Stockholm',
  'a1000001-0001-4000-8000-000000000003',
  'Running',
  NULL,
  3,
  0,
  0,
  NOW() - INTERVAL '10 minutes',
  NULL
);

-- ============================================================
-- DEMO SUPPRESSION LIST
-- ============================================================

INSERT INTO suppression_list (type, value, reason) VALUES
('Email', 'noreply@hollandoto.com', 'System address'),
('Domain', 'spam-domain.example.com', 'Known spam domain');
