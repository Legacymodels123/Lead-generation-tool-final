import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { contactSchema } from "@/lib/validations/contact";

export async function GET(request: NextRequest) {
  const db = await getDb();
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search") ?? "";
  const review_status = searchParams.get("review_status");
  const email_status = searchParams.get("email_status");
  const company_id = searchParams.get("company_id");

  let query = db
    .from("contacts")
    .select("*, company:companies(*)")
    .order("updated_at", { ascending: false });

  if (search) {
    query = query.or(
      `full_name.ilike.%${search}%,email.ilike.%${search}%,job_title.ilike.%${search}%`
    );
  }
  if (review_status && review_status !== "all")
    query = query.eq("review_status", review_status);
  if (email_status && email_status !== "all")
    query = query.eq("email_status", email_status);
  if (company_id) query = query.eq("company_id", company_id);

  const { data, error } = await query;
  if (error) return apiError(error.message, 500);
  return apiSuccess(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return apiError(parsed.error.errors[0].message);

  const data = {
    ...parsed.data,
    full_name:
      parsed.data.full_name ??
      (`${parsed.data.first_name ?? ""} ${parsed.data.last_name ?? ""}`.trim() || null),
  };

  const db = await getDb();
  const { data: contact, error } = await db
    .from("contacts")
    .insert(data)
    .select("*, company:companies(*)")
    .single();

  if (error) return apiError(error.message, 500);
  return apiSuccess(contact, 201);
}
