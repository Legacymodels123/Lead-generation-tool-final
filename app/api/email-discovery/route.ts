import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { runEmailDiscovery } from "@/lib/agents/email-discovery";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { contactId, firstName, lastName, domain, companyId } = body;

  if (!firstName || !lastName || !domain) {
    return apiError("firstName, lastName, and domain are required");
  }

  const db = await getDb();

  const { data: run, error: runError } = await db
    .from("research_runs")
    .insert({
      run_type: "Email discovery",
      input_query: `${firstName} ${lastName} @${domain}`,
      target_company_id: companyId ?? null,
      target_contact_id: contactId ?? null,
      status: "Running",
    })
    .select()
    .single();

  if (runError) return apiError(runError.message, 500);

  try {
    const { data: existingEvidence } = await db
      .from("evidence")
      .select("*")
      .eq("entity_type", "contact")
      .eq("entity_id", contactId ?? "00000000-0000-0000-0000-000000000000");

    const result = await runEmailDiscovery({
      firstName,
      lastName,
      domain,
      contactId,
      existingEvidence: existingEvidence ?? [],
    });

    // Store new evidence
    for (const ev of result.evidence) {
      if (!ev.source_url) continue;
      await db.from("evidence").insert({
        entity_type: ev.entity_type,
        entity_id: contactId ?? ev.entity_id,
        source_url: ev.source_url,
        source_domain: ev.source_domain,
        source_type: ev.source_type,
        extracted_text: ev.extracted_text,
        extracted_value: ev.extracted_value,
        confidence: ev.confidence,
      });
    }

    await db
      .from("research_runs")
      .update({
        status: "Completed",
        result_summary: result.summary,
        sources_checked: result.sourcesChecked,
        records_updated: result.candidates.length,
        completed_at: new Date().toISOString(),
      })
      .eq("id", run.id);

    return apiSuccess({
      runId: run.id,
      candidates: result.candidates,
      evidence: result.evidence,
      summary: result.summary,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Discovery failed";
    await db
      .from("research_runs")
      .update({ status: "Failed", error_message: message, completed_at: new Date().toISOString() })
      .eq("id", run.id);
    return apiError(message, 500);
  }
}
