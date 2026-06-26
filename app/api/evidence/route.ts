import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { evidenceSchema } from "@/lib/validations/evidence";

export async function GET(request: NextRequest) {
  const db = await getDb();
  const { searchParams } = request.nextUrl;
  const entity_type = searchParams.get("entity_type");
  const entity_id = searchParams.get("entity_id");

  let query = db.from("evidence").select("*").order("created_at", { ascending: false });

  if (entity_type) query = query.eq("entity_type", entity_type);
  if (entity_id) query = query.eq("entity_id", entity_id);

  const { data, error } = await query;
  if (error) return apiError(error.message, 500);
  return apiSuccess(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = evidenceSchema.safeParse(body);
  if (!parsed.success) return apiError(parsed.error.errors[0].message);

  const db = await getDb();
  const { data, error } = await db.from("evidence").insert(parsed.data).select().single();
  if (error) return apiError(error.message, 500);
  return apiSuccess(data, 201);
}
