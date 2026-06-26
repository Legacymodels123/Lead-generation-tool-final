import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";

export async function GET(request: NextRequest) {
  const db = await getDb();
  const { searchParams } = request.nextUrl;
  const status = searchParams.get("status");

  let query = db.from("research_runs").select("*").order("created_at", { ascending: false });
  if (status && status !== "all") query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return apiError(error.message, 500);
  return apiSuccess(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const db = await getDb();
  const { data, error } = await db.from("research_runs").insert(body).select().single();
  if (error) return apiError(error.message, 500);
  return apiSuccess(data, 201);
}
