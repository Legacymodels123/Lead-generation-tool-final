import { getDb } from "@/lib/supabase/db";
import { apiSuccess } from "@/lib/api";

export async function GET() {
  const db = await getDb();

  const [
    companies,
    contacts,
    reviewQueue,
    researchRuns,
    exports_,
    evidence,
  ] = await Promise.all([
    db.from("companies").select("id", { count: "exact", head: true }),
    db.from("contacts").select("id", { count: "exact", head: true }),
    db
      .from("contacts")
      .select("id", { count: "exact", head: true })
      .in("review_status", ["New", "Needs review"]),
    db
      .from("research_runs")
      .select("id", { count: "exact", head: true })
      .eq("status", "Running"),
    db.from("export_jobs").select("id", { count: "exact", head: true }),
    db.from("evidence").select("id", { count: "exact", head: true }),
  ]);

  return apiSuccess({
    companies: companies.count ?? 0,
    contacts: contacts.count ?? 0,
    reviewQueue: reviewQueue.count ?? 0,
    activeRuns: researchRuns.count ?? 0,
    exports: exports_.count ?? 0,
    evidence: evidence.count ?? 0,
  });
}
