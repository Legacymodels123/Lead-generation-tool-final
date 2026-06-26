import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { toCSV } from "@/lib/csv";
import {
  companyToHubSpotRow,
  contactToHubSpotRow,
  HUBSPOT_COMPANY_HEADERS,
  HUBSPOT_CONTACT_HEADERS,
} from "@/lib/hubspot/export";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function GET() {
  const db = await getDb();
  const { data, error } = await db
    .from("export_jobs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return apiError(error.message, 500);
  return apiSuccess(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { export_type } = body;
  if (!export_type) return apiError("export_type is required");

  const db = await getDb();
  const { data: job, error: jobError } = await db
    .from("export_jobs")
    .insert({ export_type, status: "Processing" })
    .select()
    .single();

  if (jobError) return apiError(jobError.message, 500);

  try {
    let csv = "";
    let recordCount = 0;
    const exportsDir = path.join(process.cwd(), "public", "exports");
    await mkdir(exportsDir, { recursive: true });
    const filename = `${export_type.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}.csv`;
    const filePath = `/exports/${filename}`;

    switch (export_type) {
      case "Companies": {
        const { data } = await db.from("companies").select("*");
        csv = toCSV(data ?? []);
        recordCount = data?.length ?? 0;
        break;
      }
      case "Contacts": {
        const { data } = await db.from("contacts").select("*, company:companies(company_name)");
        const rows = (data ?? []).map((c) => ({
          ...c,
          company_name: (c.company as { company_name?: string })?.company_name,
        }));
        csv = toCSV(rows);
        recordCount = rows.length;
        break;
      }
      case "HubSpot companies": {
        const { data } = await db.from("companies").select("*");
        const rows = (data ?? []).map(companyToHubSpotRow);
        csv = toCSV(rows, HUBSPOT_COMPANY_HEADERS);
        recordCount = rows.length;
        break;
      }
      case "HubSpot contacts": {
        const { data } = await db
          .from("contacts")
          .select("*, company:companies(company_name)");
        const rows = (data ?? []).map((c) =>
          contactToHubSpotRow(c, (c.company as { company_name?: string })?.company_name)
        );
        csv = toCSV(rows, HUBSPOT_CONTACT_HEADERS);
        recordCount = rows.length;
        break;
      }
      case "Evidence": {
        const { data } = await db.from("evidence").select("*");
        csv = toCSV(data ?? []);
        recordCount = data?.length ?? 0;
        break;
      }
      default:
        return apiError("Invalid export type");
    }

    await writeFile(path.join(process.cwd(), "public", filePath), csv, "utf-8");

    await db
      .from("export_jobs")
      .update({
        status: "Completed",
        file_path: filePath,
        record_count: recordCount,
        completed_at: new Date().toISOString(),
      })
      .eq("id", job.id);

    return apiSuccess({ ...job, file_path: filePath, record_count: recordCount });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Export failed";
    await db
      .from("export_jobs")
      .update({ status: "Failed", completed_at: new Date().toISOString() })
      .eq("id", job.id);
    return apiError(message, 500);
  }
}
