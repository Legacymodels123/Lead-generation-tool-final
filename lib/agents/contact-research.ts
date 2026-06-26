import { createLLMProvider } from "./llm";
import type { Contact } from "@/lib/types/database";
import { createSearchProvider } from "@/lib/search/provider";
import { extractEmailsFromText } from "@/lib/email/patterns";

export interface ContactResearchResult {
  contact: Partial<Contact>;
  evidence: {
    source_url: string;
    source_domain: string;
    extracted_text: string;
    extracted_value: string;
  }[];
  sourcesChecked: number;
  summary: string;
}

export async function runContactResearch(
  name: string,
  companyName: string,
  domain?: string
): Promise<ContactResearchResult> {
  const search = createSearchProvider();
  const llm = createLLMProvider();

  const query = `"${name}" "${companyName}" ${domain ?? ""} linkedin email`;
  const results = await search.search(query, 6);

  const evidence: ContactResearchResult["evidence"] = [];
  for (const result of results) {
    const emails = domain ? extractEmailsFromText(result.snippet, domain) : [];
    evidence.push({
      source_url: result.url,
      source_domain: new URL(result.url).hostname,
      extracted_text: result.snippet,
      extracted_value: emails[0] ?? name,
    });
  }

  const llmResponse = await llm.complete([
    {
      role: "system",
      content:
        "Extract contact details. Return JSON: first_name, last_name, job_title, linkedin_url, email (only if found in sources).",
    },
    {
      role: "user",
      content: `Contact: ${name} at ${companyName}\n\nResults:\n${results.map((r) => r.snippet).join("\n")}`,
    },
  ]);

  let parsed: Partial<Contact> = {};
  try {
    parsed = JSON.parse(llmResponse.content);
  } catch {
    const parts = name.split(" ");
    parsed = {
      first_name: parts[0],
      last_name: parts.slice(1).join(" "),
      full_name: name,
    };
  }

  return {
    contact: {
      ...parsed,
      full_name: parsed.full_name ?? name,
      review_status: "Needs review",
      contact_source: "Research run",
    },
    evidence,
    sourcesChecked: results.length,
    summary: `Found ${evidence.length} sources for ${name} at ${companyName}`,
  };
}
