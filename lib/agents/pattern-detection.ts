import type { PatternType } from "@/lib/types/database";
import { detectPatternFromEmail } from "@/lib/email/patterns";

export interface PatternDetectionResult {
  domain: string;
  pattern: PatternType;
  exampleEmail: string;
  confidence: "Confirmed" | "High" | "Medium" | "Low";
  publicExampleCount: number;
}

export function detectPatternsFromEmails(
  emails: { email: string; firstName: string; lastName: string; sourceUrl?: string }[],
  domain: string
): PatternDetectionResult[] {
  const patternCounts = new Map<PatternType, { count: number; example: string; sourceUrl?: string }>();

  for (const { email, firstName, lastName, sourceUrl } of emails) {
    if (!email.endsWith(`@${domain}`)) continue;
    const pattern = detectPatternFromEmail(email, firstName, lastName);
    const existing = patternCounts.get(pattern);
    if (existing) {
      existing.count++;
    } else {
      patternCounts.set(pattern, { count: 1, example: email, sourceUrl });
    }
  }

  return Array.from(patternCounts.entries()).map(([pattern, data]) => ({
    domain,
    pattern,
    exampleEmail: data.example,
    confidence: data.count >= 2 ? "High" : data.count === 1 ? "Medium" : "Low",
    publicExampleCount: data.count,
  }));
}
