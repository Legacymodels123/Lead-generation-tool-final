import { createServiceClient } from "@/lib/supabase/server";

export async function getDb() {
  return createServiceClient();
}
