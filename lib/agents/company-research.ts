import { createLLMProvider } from "./llm";
import type { Company } from "@/lib/types/database";
import type { SearchResult } from "@/lib/search/provider";
import { createSearchProvider } from "@/lib/search/provider";
import { createCrawler } from "@/lib/crawler/provider";

export interface CompanyResearchResult {
  company: Partial<Company>;
  evidence: {
    source_url: string;
    source_domain: string;
    extracted_text: string;
    extracted_value: string;
  }[];
  sourcesChecked: number;
  summary: string;
}

export async function runCompanyResearch(
  query: string,
  existingDomain?: string
): Promise<CompanyResearchResult> {
  const search = createSearchProvider();
  const crawler = createCrawler();
  const llm = createLLMProvider();

  const results: SearchResult[] = await search.search(
    `${query} company website about`,
    8
  );

  const evidence: CompanyResearchResult["evidence"] = [];
  const sourcesChecked = results.length;

  for (const result of results.slice(0, 3)) {
    try {
      const page = await crawler.crawl(result.url);
      if (page.text) {
        evidence.push({
          source_url: result.url,
          source_domain: new URL(result.url).hostname,
          extracted_text: page.text.slice(0, 500),
          extracted_value: result.title,
        });
      }
    } catch {
      // Skip failed crawls
    }
  }

  const llmResponse = await llm.complete([
    {
      role: "system",
      content:
        "You are a B2B company research analyst. Extract structured company data from search results. Return JSON with: company_name, domain, country, city, sector, business_focus, summary.",
    },
    {
      role: "user",
      content: `Research query: ${query}\nDomain hint: ${existingDomain ?? "unknown"}\n\nSearch results:\n${results.map((r) => `- ${r.title}: ${r.snippet} (${r.url})`).join("\n")}`,
    },
  ]);

  let parsed: Partial<Company> & { summary?: string } = {};
  try {
    parsed = JSON.parse(llmResponse.content);
  } catch {
    parsed = {
      company_name: query,
      summary: llmResponse.content,
    };
  }

  return {
    company: {
      company_name: parsed.company_name ?? query,
      domain: parsed.domain ?? existingDomain ?? null,
      country: parsed.country ?? null,
      city: parsed.city ?? null,
      sector: parsed.sector ?? null,
      business_focus: parsed.business_focus ?? null,
      research_status: "Completed",
      data_confidence: "Medium",
    },
    evidence,
    sourcesChecked,
    summary: parsed.summary ?? `Researched ${query} across ${sourcesChecked} sources`,
  };
}
