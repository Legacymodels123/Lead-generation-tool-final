import type { Company, Contact } from "@/lib/types/database";

export function companyToHubSpotRow(company: Company): Record<string, string> {
  return {
    "Company name": company.company_name,
    Domain: company.domain ?? "",
    Website: company.website ?? "",
    Country: company.country ?? "",
    City: company.city ?? "",
    "Annual Revenue": company.annual_revenue?.toString() ?? "",
    "Number of Employees": company.number_of_employees?.toString() ?? "",
    "Customer Type": company.customer_type ?? "",
    Sector: company.sector ?? "",
    "Business Focus": company.business_focus ?? "",
    "Market Detail": company.market_detail ?? "",
    "Model Opportunity": company.model_opportunity ?? "",
    "Lead Source": company.lead_source ?? "",
    "HubSpot Company ID": company.hubspot_company_id ?? "",
  };
}

export function contactToHubSpotRow(
  contact: Contact,
  companyName?: string
): Record<string, string> {
  return {
    "First Name": contact.first_name ?? "",
    "Last Name": contact.last_name ?? "",
    Email: contact.email ?? "",
    "Job Title": contact.job_title ?? "",
    Phone: contact.phone ?? "",
    Company: companyName ?? "",
    "DMU Role": contact.dmu_role ?? "",
    "LinkedIn URL": contact.linkedin_url ?? "",
    "Email Status": contact.email_status ?? "",
    "Email Confidence": contact.email_confidence ?? "",
    "Review Status": contact.review_status ?? "",
    "HubSpot Contact ID": contact.hubspot_contact_id ?? "",
  };
}

export const HUBSPOT_COMPANY_HEADERS = [
  "Company name",
  "Domain",
  "Website",
  "Country",
  "City",
  "Annual Revenue",
  "Number of Employees",
  "Customer Type",
  "Sector",
  "Business Focus",
  "Market Detail",
  "Model Opportunity",
  "Lead Source",
  "HubSpot Company ID",
];

export const HUBSPOT_CONTACT_HEADERS = [
  "First Name",
  "Last Name",
  "Email",
  "Job Title",
  "Phone",
  "Company",
  "DMU Role",
  "LinkedIn URL",
  "Email Status",
  "Email Confidence",
  "Review Status",
  "HubSpot Contact ID",
];
