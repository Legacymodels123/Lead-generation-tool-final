import type { EmailCandidate, Evidence, PatternType } from "@/lib/types/database";
import {
  calculateConfidence,
  isPrivateDomain,
  isRoleBasedEmail,
} from "./confidence";
import { generateCandidates, detectPatternFromEmail } from "./patterns";

export interface DiscoveryInput {
  firstName: string;
  lastName: string;
  domain: string;
  companyWebsite?: string;
  existingEvidence?: Evidence[];
  knownPatterns?: PatternType[];
  mxExists?: boolean;
  catchAll?: boolean;
}

export function discoverEmailCandidates(input: DiscoveryInput): EmailCandidate[] {
  const { firstName, lastName, domain, existingEvidence = [], mxExists, catchAll } = input;

  if (isPrivateDomain(domain)) {
    return [];
  }

  const candidates: EmailCandidate[] = [];
  const seen = new Set<string>();

  // Score exact emails found in evidence
  for (const ev of existingEvidence) {
    if (!ev.extracted_value?.includes("@")) continue;
    const email = ev.extracted_value.toLowerCase();
    if (seen.has(email)) continue;
    seen.add(email);

    const isOfficial =
      ev.source_domain === domain ||
      (input.companyWebsite && ev.source_url?.includes(input.companyWebsite));

    const result = calculateConfidence({
      exactOnOfficialWebsite: !!isOfficial,
      exactOnReliableSource: !isOfficial && !!ev.source_url,
      sameDomain: email.endsWith(`@${domain}`),
      nameMatches: emailIncludesName(email, firstName, lastName),
      mxExists,
      catchAll,
      noEvidenceUrl: !ev.source_url,
      isPrivateDomain: isPrivateDomain(email.split("@")[1] ?? ""),
      isRoleBasedForPerson: isRoleBasedEmail(email),
    });

    candidates.push({
      email,
      pattern: detectPatternFromEmail(email, firstName, lastName),
      score: result.score,
      confidence: result.label,
      evidence: [ev],
      rejected: result.rejected,
      rejectionReason: result.rejectionReason,
    });
  }

  // Generate pattern-based candidates
  const generated = generateCandidates({ firstName, lastName, domain });
  for (const { email, pattern } of generated) {
    if (seen.has(email)) continue;
    seen.add(email);

    const patternProven = (input.knownPatterns ?? []).includes(pattern);
    const result = calculateConfidence({
      sameDomain: true,
      nameMatches: true,
      patternProven2Plus: patternProven,
      mxExists,
      catchAll,
      noEvidenceUrl: true,
      patternOnlyGuess: !patternProven,
      isPrivateDomain: false,
      isRoleBasedForPerson: isRoleBasedEmail(email),
    });

    candidates.push({
      email,
      pattern,
      score: result.score,
      confidence: result.label,
      evidence: [],
      rejected: result.rejected,
      rejectionReason: result.rejectionReason,
    });
  }

  return candidates.sort((a, b) => b.score - a.score);
}

function emailIncludesName(email: string, firstName: string, lastName: string): boolean {
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  const f = firstName.toLowerCase().replace(/[^a-z]/g, "");
  const l = lastName.toLowerCase().replace(/[^a-z]/g, "");
  return local.includes(f) || local.includes(l) || local.includes(`${f[0]}${l}`);
}
