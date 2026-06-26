import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { contactIds, action } = body as {
    contactIds: string[];
    action: "approve" | "reject" | "suppress";
  };

  if (!contactIds?.length || !action) {
    return apiError("contactIds and action are required");
  }

  const db = await getDb();
  const statusMap = {
    approve: "Approved",
    reject: "Rejected",
    suppress: "Suppressed",
  } as const;

  const { data, error } = await db
    .from("contacts")
    .update({ review_status: statusMap[action] })
    .in("id", contactIds)
    .select();

  if (error) return apiError(error.message, 500);

  if (action === "suppress") {
    const { data: contacts } = await db
      .from("contacts")
      .select("email")
      .in("id", contactIds);
    for (const c of contacts ?? []) {
      if (c.email) {
        await db.from("suppression_list").insert({
          type: "Email",
          value: c.email,
          reason: "Suppressed via review queue",
        });
      }
    }
  }

  return apiSuccess(data);
}
