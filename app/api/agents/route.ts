import { NextRequest } from "next/server";
import { getDb } from "@/lib/supabase/db";
import { apiSuccess, apiError } from "@/lib/api";
import { runCompanyResearch } from "@/lib/agents/company-research";
import { runContactResearch } from "@/lib/agents/contact-research";
import { runEmailDiscovery } from "@/lib/agents/email-discovery";
import { segmentCompany } from "@/lib/agents/segmentation";
import { verifyEmail } from "@/lib/agents/verification";
import { detectPatternsFromEmails } from "@/lib/agents/pattern-detection";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { agent, ...params } = body;

  const db = await getDb();

  switch (agent) {
    case "company-research": {
      const { query, companyId, domain } = params;
      const { data: run } = await db
        .from("research_runs")
        .insert({
          run_type: "Company research",
          input_query: query,
          target_company_id: companyId ?? null,
          status: "Running",
        })
        .select()
        .single();

      const result = await runCompanyResearch(query, domain);

      if (companyId) {
        await db
          .from("companies")
          .update({ ...result.company, research_status: "Needs review" })
          .eq("id", companyId);
      }

      for (const ev of result.evidence) {
        await db.from("evidence").insert({
          entity_type: "company",
          entity_id: companyId ?? "00000000-0000-0000-0000-000000000000",
          ...ev,
          source_type: "Company website",
          confidence: "Medium",
        });
      }

      await db
        .from("research_runs")
        .update({
          status: "Completed",
          result_summary: result.summary,
          sources_checked: result.sourcesChecked,
          completed_at: new Date().toISOString(),
        })
        .eq("id", run!.id);

      return apiSuccess(result);
    }

    case "contact-research": {
      const { name, companyName, contactId, domain } = params;
      const result = await runContactResearch(name, companyName, domain);

      if (contactId) {
        await db
          .from("contacts")
          .update({ ...result.contact, review_status: "Needs review" })
          .eq("id", contactId);
      }

      return apiSuccess(result);
    }

    case "email-discovery": {
      const result = await runEmailDiscovery(params);
      return apiSuccess(result);
    }

    case "segmentation": {
      const { companyId } = params;
      const { data: company } = await db
        .from("companies")
        .select("*")
        .eq("id", companyId)
        .single();
      if (!company) return apiError("Company not found", 404);
      const result = await segmentCompany(company);
      return apiSuccess(result);
    }

    case "verification": {
      const { email } = params;
      const result = await verifyEmail(email);
      return apiSuccess(result);
    }

    case "pattern-detection": {
      const { emails, domain } = params;
      const result = detectPatternsFromEmails(emails, domain);
      return apiSuccess(result);
    }

    default:
      return apiError(`Unknown agent: ${agent}`);
  }
}
