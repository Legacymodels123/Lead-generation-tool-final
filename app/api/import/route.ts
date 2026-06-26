import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { parseCSV } from "@/lib/csv";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const type = formData.get("type") as string;

  if (!file || !type) return apiError("file and type are required");

  const content = await file.text();
  let rows: Record<string, string>[];

  try {
    rows = parseCSV(content);
  } catch (err) {
    return apiError(err instanceof Error ? err.message : "Invalid CSV");
  }

  const db = await getDb();
  let created = 0;
  const errors: string[] = [];

  if (type === "companies") {
    for (const row of rows) {
      const { error } = await db.from("companies").insert({
        company_name: row.company_name || row["Company name"] || row.name,
        domain: row.domain || row.Domain || null,
        website: row.website || row.Website || null,
        country: row.country || row.Country || null,
        city: row.city || row.City || null,
        customer_type: row.customer_type || row["Customer Type"] || null,
        sector: row.sector || row.Sector || null,
        business_focus: row.business_focus || row["Business Focus"] || null,
        lead_source: "CSV import",
      });
      if (error) errors.push(error.message);
      else created++;
    }
  } else if (type === "contacts") {
    for (const row of rows) {
      let companyId: string | null = null;
      const companyName = row.company || row.Company || row.company_name;
      if (companyName) {
        const { data: company } = await db
          .from("companies")
          .select("id")
          .ilike("company_name", companyName)
          .single();
        companyId = company?.id ?? null;
      }

      const { error } = await db.from("contacts").insert({
        company_id: companyId,
        first_name: row.first_name || row["First Name"] || null,
        last_name: row.last_name || row["Last Name"] || null,
        full_name:
          row.full_name ||
          `${row.first_name || row["First Name"] || ""} ${row.last_name || row["Last Name"] || ""}`.trim() ||
          null,
        job_title: row.job_title || row["Job Title"] || null,
        email: row.email || row.Email || null,
        phone: row.phone || row.Phone || null,
        linkedin_url: row.linkedin_url || row["LinkedIn URL"] || null,
        contact_source: "CSV import",
        review_status: "New",
      });
      if (error) errors.push(error.message);
      else created++;
    }
  } else {
    return apiError("type must be companies or contacts");
  }

  return apiSuccess({ created, errors: errors.slice(0, 5), total: rows.length });
}
