export { discoverEmailCandidates } from "@/lib/email/discovery";
export type { DiscoveryInput } from "@/lib/email/discovery";

import { discoverEmailCandidates, type DiscoveryInput } from "@/lib/email/discovery";
import { createSearchProvider } from "@/lib/search/provider";
import { createCrawler } from "@/lib/crawler/provider";
import { extractEmailsFromText } from "@/lib/email/patterns";
import type { EmailCandidate, Evidence } from "@/lib/types/database";

export interface EmailDiscoveryResult {
  candidates: EmailCandidate[];
  evidence: Evidence[];
  sourcesChecked: number;
  summary: string;
}

export async function runEmailDiscovery(
  input: DiscoveryInput & { contactId?: string }
): Promise<EmailDiscoveryResult> {
  const search = createSearchProvider();
  const crawler = createCrawler();
  const { firstName, lastName, domain } = input;

  const query = `"${firstName} ${lastName}" email @${domain}`;
  const results = await search.search(query, 5);

  const foundEvidence: Evidence[] = [...(input.existingEvidence ?? [])];

  for (const result of results.slice(0, 2)) {
    try {
      const page = await crawler.crawl(result.url);
      const emails = extractEmailsFromText(page.text, domain);
      for (const email of emails) {
        foundEvidence.push({
          id: crypto.randomUUID(),
          entity_type: "contact",
          entity_id: input.contactId ?? "",
          source_url: result.url,
          source_domain: new URL(result.url).hostname,
          source_type: "Company website",
          extracted_text: page.text.slice(0, 300),
          extracted_value: email,
          confidence: "Medium",
          checked_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
        });
      }
    } catch {
      const emails = extractEmailsFromText(result.snippet, domain);
      for (const email of emails) {
        foundEvidence.push({
          id: crypto.randomUUID(),
          entity_type: "contact",
          entity_id: input.contactId ?? "",
          source_url: result.url,
          source_domain: new URL(result.url).hostname,
          source_type: "Other",
          extracted_text: result.snippet,
          extracted_value: email,
          confidence: "Low",
          checked_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
        });
      }
    }
  }

  const candidates = discoverEmailCandidates({
    ...input,
    existingEvidence: foundEvidence,
  });

  return {
    candidates,
    evidence: foundEvidence,
    sourcesChecked: results.length,
    summary: `Generated ${candidates.length} email candidates for ${firstName} ${lastName} @ ${domain}`,
  };
}
