import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { contactUpdateSchema } from "@/lib/validations/contact";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = await getDb();
  const { data, error } = await db
    .from("contacts")
    .select("*, company:companies(*)")
    .eq("id", id)
    .single();
  if (error) return apiError(error.message, 404);
  return apiSuccess(data);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const parsed = contactUpdateSchema.safeParse(body);
  if (!parsed.success) return apiError(parsed.error.errors[0].message);

  const db = await getDb();
  const { data: existing } = await db
    .from("contacts")
    .select("review_status")
    .eq("id", id)
    .single();

  // Never overwrite approved data automatically from research
  if (
    existing?.review_status === "Approved" &&
    body._fromResearch
  ) {
    return apiError("Cannot overwrite approved contact data from research", 403);
  }

  const { data, error } = await db
    .from("contacts")
    .update(parsed.data)
    .eq("id", id)
    .select("*, company:companies(*)")
    .single();

  if (error) return apiError(error.message, 500);
  return apiSuccess(data);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = await getDb();
  const { error } = await db.from("contacts").delete().eq("id", id);
  if (error) return apiError(error.message, 500);
  return apiSuccess({ deleted: true });
}
