import type { DataConfidence } from "@/lib/types/database";

export interface ConfidenceInput {
  exactOnOfficialWebsite?: boolean;
  exactOnReliableSource?: boolean;
  sameDomain?: boolean;
  nameMatches?: boolean;
  patternProven2Plus?: boolean;
  mxExists?: boolean;
  verificationPositive?: boolean;
  catchAll?: boolean;
  noEvidenceUrl?: boolean;
  patternOnlyGuess?: boolean;
  isPrivateDomain?: boolean;
  isRoleBasedForPerson?: boolean;
  roleConfirmed?: boolean;
}

export interface ConfidenceResult {
  score: number;
  label: DataConfidence;
  rejected: boolean;
  rejectionReason?: string;
  breakdown: { factor: string; points: number }[];
}

const ROLE_PREFIXES = [
  "info",
  "contact",
  "sales",
  "support",
  "admin",
  "hello",
  "noreply",
  "no-reply",
  "office",
  "enquiries",
  "hr",
  "jobs",
  "careers",
  "marketing",
  "press",
  "media",
];

const PRIVATE_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "aol.com",
  "protonmail.com",
  "live.com",
];

export function isPrivateDomain(domain: string): boolean {
  return PRIVATE_DOMAINS.includes(domain.toLowerCase());
}

export function isRoleBasedEmail(email: string): boolean {
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  return ROLE_PREFIXES.some(
    (prefix) => local === prefix || local.startsWith(prefix + ".")
  );
}

export function scoreToLabel(score: number): DataConfidence {
  if (score >= 90) return "Confirmed";
  if (score >= 75) return "High";
  if (score >= 55) return "Medium";
  if (score >= 30) return "Low";
  return "Do not use";
}

export function calculateConfidence(input: ConfidenceInput): ConfidenceResult {
  const breakdown: { factor: string; points: number }[] = [];
  let score = 0;

  if (input.isPrivateDomain) {
    return {
      score: 0,
      label: "Do not use",
      rejected: true,
      rejectionReason: "Private email domain — cannot use for B2B outreach",
      breakdown: [{ factor: "Private domain", points: 0 }],
    };
  }

  if (input.isRoleBasedForPerson && !input.roleConfirmed) {
    return {
      score: 0,
      label: "Do not use",
      rejected: true,
      rejectionReason: "Role-based email for a named person without confirmation",
      breakdown: [{ factor: "Role-based rejection", points: 0 }],
    };
  }

  if (input.exactOnOfficialWebsite) {
    breakdown.push({ factor: "Exact on official website", points: 50 });
    score += 50;
  }
  if (input.exactOnReliableSource) {
    breakdown.push({ factor: "Exact on reliable public source", points: 40 });
    score += 40;
  }
  if (input.sameDomain) {
    breakdown.push({ factor: "Same domain", points: 15 });
    score += 15;
  }
  if (input.nameMatches) {
    breakdown.push({ factor: "Name matches", points: 20 });
    score += 20;
  }
  if (input.patternProven2Plus) {
    breakdown.push({ factor: "Pattern proven 2+ examples", points: 20 });
    score += 20;
  }
  if (input.mxExists) {
    breakdown.push({ factor: "MX exists", points: 10 });
    score += 10;
  }
  if (input.verificationPositive) {
    breakdown.push({ factor: "Verification positive", points: 25 });
    score += 25;
  }
  if (input.catchAll) {
    breakdown.push({ factor: "Catch-all domain", points: -20 });
    score -= 20;
  }
  if (input.noEvidenceUrl) {
    breakdown.push({ factor: "No evidence URL", points: -25 });
    score -= 25;
  }
  if (input.patternOnlyGuess) {
    breakdown.push({ factor: "Pattern-only guess", points: -40 });
    score -= 40;
  }

  score = Math.max(0, Math.min(100, score));

  return {
    score,
    label: scoreToLabel(score),
    rejected: score < 30,
    breakdown,
  };
}

export function confidenceColor(label: DataConfidence): string {
  switch (label) {
    case "Confirmed":
      return "text-success";
    case "High":
      return "text-success";
    case "Medium":
      return "text-warning";
    case "Low":
      return "text-muted";
    case "Do not use":
      return "text-error";
    default:
      return "text-muted";
  }
}

export function confidenceBarColor(score: number): string {
  if (score >= 90) return "bg-success";
  if (score >= 75) return "bg-success";
  if (score >= 55) return "bg-warning";
  if (score >= 30) return "bg-muted";
  return "bg-error";
}
