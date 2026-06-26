import type { Company } from "@/lib/types/database";
import { createLLMProvider } from "./llm";

export interface SegmentationResult {
  customerType: string;
  sector: string;
  businessFocus: string;
  modelOpportunity: string;
  confidence: string;
}

export async function segmentCompany(company: Company): Promise<SegmentationResult> {
  const llm = createLLMProvider();

  const response = await llm.complete([
    {
      role: "system",
      content:
        "Classify this automotive B2B company. Return JSON: customerType, sector, businessFocus, modelOpportunity, confidence.",
    },
    {
      role: "user",
      content: JSON.stringify({
        name: company.company_name,
        domain: company.domain,
        country: company.country,
        employees: company.number_of_employees,
        market_detail: company.market_detail,
      }),
    },
  ]);

  try {
    return JSON.parse(response.content);
  } catch {
    return {
      customerType: company.customer_type ?? "Other",
      sector: company.sector ?? "Other",
      businessFocus: company.business_focus ?? "Other",
      modelOpportunity: company.model_opportunity ?? "",
      confidence: "Low",
    };
  }
}
