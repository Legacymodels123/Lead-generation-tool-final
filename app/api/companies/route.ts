import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { companySchema } from "@/lib/validations/company";

export async function GET(request: NextRequest) {
  const db = await getDb();
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search") ?? "";
  const sector = searchParams.get("sector");
  const research_status = searchParams.get("research_status");

  let query = db.from("companies").select("*").order("updated_at", { ascending: false });

  if (search) {
    query = query.or(
      `company_name.ilike.%${search}%,domain.ilike.%${search}%,country.ilike.%${search}%`
    );
  }
  if (sector && sector !== "all") query = query.eq("sector", sector);
  if (research_status && research_status !== "all")
    query = query.eq("research_status", research_status);

  const { data, error } = await query;
  if (error) return apiError(error.message, 500);
  return apiSuccess(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = companySchema.safeParse(body);
  if (!parsed.success) return apiError(parsed.error.errors[0].message);

  const db = await getDb();
  const { data, error } = await db
    .from("companies")
    .insert(parsed.data)
    .select()
    .single();

  if (error) return apiError(error.message, 500);
  return apiSuccess(data, 201);
}
